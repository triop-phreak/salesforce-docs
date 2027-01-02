---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: eca448ec5e84326de9666371e90051c52914015ec439e32eec44a556979db12f
title: 可更新訂閱授權
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server-linux/license_usl.md
canonical_url: https://help.tableau.com/current/server-linux/zh-tw/license_usl.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d32a62449aabec43ca1a23b9d0a088bff4c05aed42177f1c63369753008f488c
description: Use Updatable Subscription Licensing (USL) to manage Tableau Server with a single key.
---
[跳至主要內容](#main-content)

# 可更新訂閱授權 (USL)

可更新訂閱授權無需為各種產品類型、容量或訂閱期限管理多個單獨的產品金鑰，從而簡化了 Tableau Server 的授權管理要求。

## 瞭解 USL 的基礎知識

透過 USL，Tableau 部署的所有授權功能和屬性（其「授權權利」）均以單一統一產品金鑰進行佈建。

此外，USL 將後續授權更新、附加元件和權利變更的交付整合為隨時間推移對單一可更新產品金鑰進行的更新，因此它會始終反映其指定部署的完整授權權利。

您可以將每次更新視為為現有產品金鑰新增一層新屬性；這些分層更新每個都有一個唯一對應的啟用 ID。（透過啟用或重新整理產品金鑰）將伺服器安裝與 Tableau 的授權服務同步時，系統會為本機伺服器安裝取得最新的啟用 ID，以反映部署更新的授權權利。

取得產品金鑰的最新啟用 ID 所需的流程會有所不同，具體取決於部署的網際網路連線。

## 在線上或連線環境中啟用 USL

在線上或連線環境中，用於啟用和解鎖部署授權權利的 USL 產品金鑰會隨著時間的推移保持不變。

- 透過啟用或重新整理原始 USL 產品金鑰（在 Tableau 客戶入口網站中反映為「金鑰名稱」），連線環境會自動取得可用於授權權利的最新啟用 ID，這由與 Tableau 託管授權服務的即時通訊來實現。
- 對於設定為使用 Tableau 的執行授權 (ATR) 授權服務的伺服器安裝，這些更新會在定期使用 ATR 服務簽入伺服器期間在背景以靜默方式下載。

## 在離線或中斷連線的環境中啟用 USL

在離線或中斷連線的環境中，伺服器和 Tableau 的託管授權服務之間沒有直接通訊，因此 USL 產品金鑰無法用於自動擷取新的啟用 ID 更新。

- 相反，管理員必須透過 Tableau 的離線啟用流程直接啟用最新的啟用 ID，以反映部署授權權利的更新。
- 將新的啟用 ID 新增至授權權利後，先前的啟用 ID 不能用於啟用；它們在功能上變得過時了。
- 為此，最新的目前啟用 ID 會始終反映在 Tableau 客戶入口網站中，作為 USL 產品金鑰的授權詳細資訊檢視中可見的「離線啟用 ID」。
- 由於授權權利的任何更新都會產生新的啟用 ID，因此離線啟用 ID 將隨著時間的推移反覆變更。

> [!IMPORTANT]
> 
> **重要提示：**Tableau 的離線啟用要求客戶使用最新的離線啟用 ID 來啟用軟體的任何新安裝。

### 在離線環境中管理授權權利更新

鑑於在中斷連線的環境中啟用 USL 產品金鑰時需要利用最新的離線啟用 ID，因此在嘗試啟用任何新的或現有的 Tableau Server 安裝之前，從 Tableau 客戶入口網站取得目前的離線啟用 ID 非常重要。這可能與您上次使用的方法不符。

Salesforce 的佈建系統會定期同步，以確保完整、準確的履行，這可以為您的授權權利產生一個新的離線啟用 ID，與任何特定購買或訂閱更新無關。請務必在對部署中的有效授權進行任何變更_之前_（包括在部署伺服器軟體的任何新安裝之前）檢查客戶入口網站，以確認目前的離線啟用 ID 並確保成功啟用。

以下是與離線啟用 ID 生命週期相關的一些關鍵點：

- 成功啟用_始終需要_
    
    1. 停用較早的離線啟用 ID，以及
    2. 啟用目前離線啟用 ID。
    
    對於設定為使用 ATR（離線）的伺服器安裝，會自動處理早期離線啟用 ID 的停用。
- 簽發新的離線啟用 ID _會阻止_使用任何先前的離線啟用 ID 完成的新啟用。
    
    因此，在部署中進行任何授權更新之前，請務必查閱客戶入口網站。
- 新的離線啟用 ID _不會影響_您先前啟用過 USL 產品金鑰的任何伺服器環境。
    
    - 在直接套用新的離線啟用 ID 之前，這些安裝不會反映更新的授權權利。

### USL 離線啟用說明

**附註**：使用 ATR 並為 Tableau Server 啟用 USL 授權時 ，則可以使用產品**金鑰名稱**或**離線啟用 ID**。建議使用金鑰名稱，因為您不需要確定離線啟用 ID。

若要在離線或中斷連線的環境中啟用 USL：

1. 識別 Tableau Server 部署的目前產品金鑰或離線啟用 ID。
    
    可以在 Tableau 客戶入口網站中找到離線啟用 ID，方法是巡覽至「授權」窗格並按一下 USL 產品金鑰以開啟「授權詳細資料」檢視。20 位數字的字串會標示為「離線啟用 ID」。有關更多詳細資訊，請參閱知識庫文章[查找要在 Tableau Server 上離線啟用的正確金鑰](https://kb.tableau.com/articles/HowTo/Find-the-Correct-Key-to-Offline-Activate-on-Tableau-Server?lang=zh-tw)
2. 在 Tableau Server 上啟用產品金鑰或離線啟用 ID，具體取決於您的啟用方法。
    
    請按照[離線啟用 Tableau Server](https://help.tableau.com/current/server-linux/zh-tw/activate_off.htm) 中的步驟離線啟用 Tableau Server（適用於 USL 和 USL 之前的產品金鑰）。

### USL 離線授權權利更新

在離線環境中變更授權權利所需的步驟取決於您的啟用方法（ATR 或舊版 FNO）以及您的 Tableau Server 版本。

- ATR _和_版本 2023.1.0 或更高版本：
    
    不支援使用 ATR 離線啟用授權變更。必須從 Tableau Server 安裝中本機移除授權，且支援人員必須手動停用授權。有關詳細資訊，請參閱 Knowledge 文章 [Tableau Server 2023.1+：使用 ATR 進行離線授權停用不可用](https://help.salesforce.com/s/articleView?id=001534333&type=1)。
- 舊版 FNO 啟用_或_ 2023.1.0 之前的任何版本：
    
    1. 從客戶入口網站取得目前離線啟用 ID
    2. 停止 Tableau Server：
        
        tsm stop
    3. 對伺服器上現有的已啟用金鑰啟動離線停用。此離線啟用 ID 現在在您的環境中已淘汰。離線停用會建立傳回請求檔案。儲存此檔案。您需要它來進行後續步驟。
    4. 對新的離線啟用 ID 啟動離線啟用請求。這會產生啟用請求。儲存此檔案以供下一步使用。
    5. 將傳回請求檔案和啟用請求檔案傳輸到可存取網際網路的電腦。
    6. 巡覽至[離線啟用頁面](https://www.tableau.com/zh-tw/support/activation)，並按以下順序啟動兩個請求：
        
        1. 上傳傳回請求檔案並下載回應檔案；儲存並繼續。
        2. 上傳啟用請求檔案並下載回應檔案；儲存並繼續。
    7. 將傳回回應檔案和啟用回應檔案傳送到已中斷連線的 Tableau Server 電腦。
    8. 套用傳回回應檔案。
    9. 套用啟用回應檔案。
    10. 啟動 Tableau Server：
        
        tsm start