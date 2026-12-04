param(
    [Parameter(Mandatory)]
    [uri] $Url,
    [switch] $RequireSecurityHeaders
)

$ErrorActionPreference = 'Stop'

function Get-PortfolioResponse([uri] $Address) {
    $response = Invoke-WebRequest -Uri $Address -UseBasicParsing -TimeoutSec 15
    if ($response.StatusCode -ne 200) {
        throw "Expected HTTP 200 from $Address"
    }
    if ($RequireSecurityHeaders) {
        foreach ($header in 'Content-Security-Policy', 'X-Content-Type-Options', 'X-Frame-Options', 'Referrer-Policy') {
            if (-not $response.Headers[$header]) {
                throw "Missing $header on $Address"
            }
        }
    }
    return $response
}

$page = Get-PortfolioResponse $Url
if ($page.Content -notmatch '<title>Sakthi Murugan A \| Portfolio</title>' -or $page.Content -notmatch 'id="root"') {
    throw "The response does not contain the expected portfolio HTML."
}

foreach ($extension in 'js', 'css') {
    $asset = [regex]::Match($page.Content, "(?:src|href)=""([^""]*/assets/[^""]+\.$extension)""")
    if (-not $asset.Success) {
        throw "The page does not reference a built .$extension asset."
    }
    $assetUrl = [uri]::new($Url, $asset.Groups[1].Value)
    $response = Get-PortfolioResponse $assetUrl
    $expectedType = if ($extension -eq 'js') { 'javascript' } else { 'text/css' }
    if ($response.Headers['Content-Type'] -notmatch $expectedType) {
        throw "Unexpected content type for $assetUrl"
    }
}

Write-Output "Portfolio HTML, JavaScript, and CSS passed at $Url"
