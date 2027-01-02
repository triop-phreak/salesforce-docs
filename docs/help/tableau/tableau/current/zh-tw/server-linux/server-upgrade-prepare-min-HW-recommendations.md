---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: baa1ab71b92ba1536061d5655d84fb62b86f4fc7f279d770c2694b09e4193aac
title: 伺服器升級 - 最低硬體建議
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server-linux/server-upgrade-prepare-min-HW-recommendations.md
canonical_url: https://help.tableau.com/current/server-linux/zh-tw/server-upgrade-prepare-min-HW-recommendations.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5a6d1178a46949b6bb3933286c2098eea9f4365b199175f41ca6ea49dfd7c898
description: Review minimum hardware recommendations before a Tableau Server upgrade.
---
[跳至主要內容](#main-content)

# 伺服器升級 - 最低硬體建議

對於生產環境，要升級 Tableau Server 的電腦至少應符合或超過最低硬體建議。這些推薦設定為一般性設定。Tableau Server 安裝的實際系統需求可能因許多因素而異，其中包括使用者數以及擷取的數量和大小。如果安裝程式判斷您的電腦未滿足以下推薦設定，您就會收到警告，但仍可以繼續安裝程序。此處列出的最低建議旨在作為一般指導原則使用。但適用於您環境的建議可能有所不同。有關詳情，請參閱[建議基本設定](https://help.tableau.com/current/server/zh-tw/server_baseline_config.htm)主題的[硬體建議部分](https://help.tableau.com/current/server/zh-tw/server_baseline_config.htm#hardware-recommendations)。

<table class="table--plain"><colgroup><col><col style="width: 214px;"><col><col><col></colgroup><thead><tr class="TableStyle-Basic-Border-Head-Header1"><th style="text-align: left;" class="TableStyle-Basic-Border-HeadE-Column1-Header1"><p><i>安裝類型</i></p></th><th style="text-align: left;" class="TableStyle-Basic-Border-HeadE-Column1-Header1"><p><i>處理器</i></p></th><th style="text-align: left;" class="TableStyle-Basic-Border-HeadE-Column1-Header1"><p><i>CPU</i></p></th><th style="text-align: left;" class="TableStyle-Basic-Border-HeadE-Column1-Header1"><p><i>RAM</i></p></th><th style="text-align: left;" class="TableStyle-Basic-Border-HeadE-Column1-Header1"><p><i>可用磁碟空間</i></p></th></tr></thead><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" rowspan="3"><p>單節點</p></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><ul><li>64 位元（x86_64 晶片組）</li><li>必須支援 SSE4.2 和 POPCNT 指令集</li><li>不支援基於 ARM 的處理器</li></ul></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>8 核心（16 個 vCPU），2.0 Ghz 或更高</p></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>版本 2022.3 及更高版本：</p><ul><li>128 GB</li></ul><p>版本 2021.4.0 到版本 2022.1.x：</p><ul><li>64 GB</li></ul><p>版本 2021.3.x 及更早版本：</p><ul><li>32 GB</li></ul></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>50 GB</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" colspan="4">如果要將 Tableau Prep Conductor 新增至 Tableau Server 安裝，建議您新增第二個節點，並將其專門用於執行 Tableau Server Prep Conductor。此節點應最少具有 4 個核心（8 個 vCPU）和 16 GB 的 RAM。</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" colspan="4">建議交換記憶體：系統 RAM 的平方根或 8 GB，以較大者為準。</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><p>多節點和企業部署</p></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1" colspan="4"><p colspan="4">請與 Tableau 聯絡以獲得技術指導。</p><p>除以下情況，節點必須符合或超過最低硬體要求：</p><ul><li><p>執行最多兩個背景程式執行個體的專用背景程式節點，其中可能可以具有 4 個核心。</p></li><li><p>Tableau Prep Conductor 專用節點：最少 4 個核心（8 個 vCPU）和 16 GB 的 RAM。</p></li><li><p>獨立閘道的專用節點：至少 2 個核心（4 個 vCPU）、8 GB RAM 和 100 GB 可用磁碟空間。</p></li></ul></td></tr></tbody></table>

**重要資訊：**在初始化 TSM 之前，無法檢查磁碟空間要求。如果您沒有足夠的空間，則直到安裝 Tableau Server 套裝軟體之後才會告訴您。

50 GB 可用磁碟空間，其中至少 15 GB 分配給 `/opt` 目錄，剩餘空間則分配給 `/var` 目錄以供資料存放區使用。

- 可用磁碟空間在 Tableau Server 安裝程式解壓縮之後計算而得。安裝程式需使用約 1 GB 的空間。您可能需要分配額外的磁碟空間，端視多種因素而定（例如是否使用擷取功能）。
    
    Tableau Server 核心程式必須安裝在至少具有 15 GB 可用磁碟空間的目錄中。如果嘗試在沒有足夠空間的電腦上安裝 Tableau Server，Tableau Server 套裝軟體將會安裝，但您將無法繼續執行安裝程式。預設安裝位置為 `/opt` 目錄。可以變更至 RHEL 發行版本上 Tableau Server 的安裝路徑。
    
    如果打算大量使用擷取，則可能需要指派額外的磁碟空間。可以在安裝過程中為資料（擷取）存儲指定其他目錄。
- **外部檔案存儲的網絡附加存儲空間要求：**如果計劃使用[外部檔案存放區設定 Tableau Server](https://help.tableau.com/current/server-linux/zh-tw/server_external_filestore_storage.htm)，則需要估計網絡附加存儲專用的存儲空間量。
    
    估算存儲空間：必須考慮發布和重新整理擷取所需的存儲空間。此外，還必須考慮存放庫備份的大小，除非按照[選項 2：單獨備份存放庫](https://help.tableau.com/current/server-linux/zh-tw/server_external_filestore_storage_backup_restore.htm#backup-repository-separately)主題中的說明，特別選擇單獨進行存放庫備份的選項。
    
    - 擷取：
        - 考慮將發佈到 Tableau Server 的擷取的數量，以及每個擷取的大小。透過將若干擷取發佈到 Tableau Server 並隨後檢查使用的磁碟空間來測試您的需求。可以使用這一磁碟空間量來說明您算出一段時間內有多少擷取將發佈到 Tableau Server，以及每個現有擷取的大小將如何增長。
        - 考慮擷取重新整理期間臨時目錄所需的空間。在重新整理期間存儲擷取的臨時目錄需要的磁碟空間可能最多要比擷取的最終檔案大小大三倍。
    - 存放庫備份：
        - 若要取得存放庫資料的預估，請檢查 `<data directory>/pgsql/data/base` 目錄的大小。
        - 若要取得存放庫資料的實際大小，請開啟備份檔案並使用 `workgroup.pg_dump` 檔案的大小。
- 內核數基於「物理」內核。物理內核可能表示實際伺服器硬體或虛擬機器 (VM) 上的內核。出於計算內核數的目的，將忽略超執行緒。
- 顯示的 RAM 是針對單一節點安裝的最低建議。根據活動、使用者數量以及背景工作等，RAM 更多時，安裝功能可能更好。

要查看完整的建議清單及最低要求，請參閱[Tableau Server 的最低硬體需求和推薦設定](https://help.tableau.com/current/server-linux/zh-tw/server_hardware_min.htm)。有關 Tableau 內部用於測試延展性的硬體規格，請參閱[生產安裝的硬體建議](https://help.tableau.com/current/server-linux/zh-tw/server_baseline_config.htm#Hardware)。

有關雲端 Tableau Server 的硬體推薦設定，請參閱以下內容：

- [選取 AWS 執行個體類型和大小](https://help.tableau.com/current/server-linux/zh-tw/ts_aws_virtual_machine_selection.htm)
- [選取 Google 計算引擎虛擬機器類型和大小](https://help.tableau.com/current/server-linux/zh-tw/ts_gcp_virtual_machine_selection.htm)
- [選取 Microsoft Azure 虛擬機器類型和大小](https://help.tableau.com/current/server-linux/zh-tw/ts_azure_virtual_machine_selection.htm)

繼續閱讀[伺服器升級 - 檢查變更內容](https://help.tableau.com/current/server-linux/zh-tw/server-upgrade-prepare-whats-changed.htm)。