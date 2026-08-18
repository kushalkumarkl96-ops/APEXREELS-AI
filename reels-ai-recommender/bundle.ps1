$root = $PSScriptRoot
$html = Get-Content (Join-Path $root 'index.html') -Raw
$css = Get-Content (Join-Path $root 'css\style.css') -Raw
$dataset = Get-Content (Join-Path $root 'js\dataset.js') -Raw
$intent = Get-Content (Join-Path $root 'js\engine\intentExtractor.js') -Raw
$antiHype = Get-Content (Join-Path $root 'js\engine\antiHypeFilter.js') -Raw
$recommender = Get-Content (Join-Path $root 'js\engine\recommender.js') -Raw
$app = Get-Content (Join-Path $root 'js\app.js') -Raw

# Remove export and import statements
$datasetClean = $dataset -replace 'export const ', 'const ' -replace 'export ', ''
$intentClean = $intent -replace 'export class ', 'class ' -replace 'export ', ''
$antiHypeClean = $antiHype -replace 'export class ', 'class ' -replace 'export ', ''
$recommenderClean = $recommender -replace 'import\s+.*?;\s*', '' -replace 'export class ', 'class ' -replace 'export ', ''
$appClean = $app -replace 'import\s+.*?;\s*', '' -replace 'export ', ''

# Inject CSS inline
$cssBlock = "<style>`n" + $css + "`n</style>"
$htmlBundle = $html.Replace('<link rel="stylesheet" href="css/style.css">', $cssBlock)

# Inject JS bundle inline
$jsBlock = "<script>`n" + $datasetClean + "`n" + $intentClean + "`n" + $antiHypeClean + "`n" + $recommenderClean + "`n" + $appClean + "`n</script>"
$htmlBundle = $htmlBundle.Replace('<script type="module" src="js/app.js"></script>', $jsBlock)

$outputPath = Join-Path $root 'index_standalone.html'
[System.IO.File]::WriteAllText($outputPath, $htmlBundle, [System.Text.Encoding]::UTF8)
Write-Output "Generated index_standalone.html with size $( (Get-Item $outputPath).Length ) bytes"
