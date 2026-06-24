<#
  Descarga organizada de los PDF de oportunidades de la NCIA.
  Fuente: https://www.ncia.nato.int/systems/file_download.ashx?pg=PG&ver=VER
  Uso:  powershell -ExecutionPolicy Bypass -File .\download_pdfs.ps1
#>

$ErrorActionPreference = 'Stop'
$root = Split-Path -Parent $MyInvocation.MyCommand.Path
$ua   = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/149.0.0.0 Safari/537.36'

# pg ; ver ; carpeta ; nombre-fichero
$items = @(
  @('2667','1','RFI-RFBV','RFI-424365-CETIS_pg2667.pdf'),
  @('2659','1','Competitive-Procurement','424346-PBN-Comms-WLAN_pg2659.pdf'),
  @('2655','2','RFI-RFBV','RFI-07296-VTC_pg2655.pdf'),
  @('2654','2','RFI-RFBV','RFI-424358-FEM_pg2654.pdf'),
  @('2653','2','RFI-RFBV','ON-X_pg2653.pdf'),
  @('2652','2','RFI-RFBV','RFBV-07260-AVL_pg2652.pdf'),
  @('2651','1','Competitive-Procurement','RFQ-CO-424368-DCS_pg2651.pdf'),
  @('2642','3','Competitive-Procurement','RFQ-CO-424341-WilMA_pg2642.pdf'),
  @('2640','3','Competitive-Procurement','RFQ-CO-424362-IR_pg2640.pdf'),
  @('2638','4','Competitive-Procurement','IFB-424334-ARTEMIS-AAM_pg2638.pdf'),
  @('2635','7','RFI-RFBV','RFI-187262-GEOAI_pg2635.pdf'),
  @('2627','3','Competitive-Procurement','RFQ-CO-424358-TSSU_pg2627.pdf'),
  @('2626','3','Competitive-Procurement','RFQ-CO-424357-SIEM_pg2626.pdf'),
  @('2617','2','Competitive-Procurement','IFB-CO-424332-DCEP-UAM_pg2617.pdf'),
  @('2614','8','Competitive-Procurement','RFQ-CO-423324-ITMSI_pg2614.pdf'),
  @('2611','4','Competitive-Procurement','IFB-424348-IEAC_pg2611.pdf'),
  @('2610','3','Competitive-Procurement','IFB-424210-IEAC_pg2610.pdf'),
  @('2605','3','Competitive-Procurement','RFQ-CO-186487-CWIX_pg2605.pdf'),
  @('2597','2','Competitive-Procurement','RFQ-CO-424345-NBIIC_pg2597.pdf'),
  @('2589','2','Competitive-Procurement','IFB-424333-ARTEMIS-ABM_pg2589.pdf'),
  @('2588','10','Competitive-Procurement','IFB-CO-424340-e-FIT_pg2588.pdf'),
  @('2584','4','Competitive-Procurement','IFB-42602799-AirC2ISInc2-D2A_pg2584.pdf'),
  @('2583','2','Competitive-Procurement','IFB-CO-115768-AIRC2ISINC2_pg2583.pdf'),
  @('2578','5','Competitive-Procurement','RFP-CO-424322-SOF_pg2578.pdf'),
  @('2576','4','Competitive-Procurement','IFB-CO-424239_pg2576.pdf'),
  @('2568','2','Competitive-Procurement','IFB-CO-424325-SOCC-SOLO_pg2568.pdf'),
  @('2567','4','Competitive-Procurement','IFB-CO-424324-SOCC-LES_pg2567.pdf'),
  @('2565','6','Competitive-Procurement','IFB-CO-424323_pg2565.pdf'),
  @('2564','10','Competitive-Procurement','IFB-CO-424256-SOFC2CIS-ACE_pg2564.pdf'),
  @('2539','8','Competitive-Procurement','IFB-CO-422181-ASNMC_pg2539.pdf'),
  @('2536','5','Competitive-Procurement','IFB-CO-15571-TACSAT_pg2536.pdf'),
  @('2529','4','Competitive-Procurement','IFB-CO-424244-SATCOM_pg2529.pdf'),
  @('2528','5','Competitive-Procurement','IFB-CO-115686-SGSCLS_pg2528.pdf'),
  @('2517','4','Competitive-Procurement','RFP-CO-424296-CSDM_pg2517.pdf'),
  @('2406','2','ICB-BOA','IFB-CO-422181-ASNMC_pg2406.pdf'),
  @('2341','3','ICB-BOA','IFB-CO-423300-SSSB_pg2341.pdf'),
  @('2233','7','ICB-BOA','IFB-CO-423291-PPFA_pg2233.pdf')
)

$ok = 0; $fail = 0
foreach ($it in $items) {
  $pg, $ver, $folder, $name = $it
  $dir = Join-Path $root "pdfs\$folder"
  if (-not (Test-Path $dir)) { New-Item -ItemType Directory -Force -Path $dir | Out-Null }
  $dest = Join-Path $dir $name
  $url  = "https://www.ncia.nato.int/systems/file_download.ashx?pg=$pg&ver=$ver"
  try {
    Invoke-WebRequest -Uri $url -OutFile $dest -UserAgent $ua -TimeoutSec 120
    $sz = [math]::Round((Get-Item $dest).Length/1KB,1)
    Write-Host ("[OK]   {0}  ({1} KB)" -f $name, $sz) -ForegroundColor Green
    $ok++
  } catch {
    Write-Host ("[FAIL] {0}  -> {1}" -f $name, $_.Exception.Message) -ForegroundColor Red
    $fail++
  }
}
Write-Host ""
Write-Host ("Completado. Descargados: {0}  Fallidos: {1}" -f $ok, $fail) -ForegroundColor Cyan
