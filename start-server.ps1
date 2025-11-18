# Script untuk menghentikan proses di port 3001 dan menjalankan JSON Server
$port = 3001
$connections = netstat -ano | findstr ":$port"
if ($connections) {
    $connections | ForEach-Object {
        $parts = $_ -split '\s+'
        $processId = $parts[-1]
        if ($processId -and $processId -ne '0') {
            Write-Host "Menghentikan proses PID: $processId di port $port"
            Stop-Process -Id $processId -Force -ErrorAction SilentlyContinue
        }
    }
    Start-Sleep -Seconds 1
    Write-Host "Port $port sudah bebas"
} else {
    Write-Host "Port $port tidak digunakan"
}

Write-Host "Menjalankan JSON Server di port $port..."
json-server --watch db.json --port $port