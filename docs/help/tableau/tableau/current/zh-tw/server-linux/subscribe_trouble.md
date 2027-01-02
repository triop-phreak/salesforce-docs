---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 72964d99a8e778a98aa15c81182438fc3351da5a928ad69472073f421c017468
title: 訂閱疑難排解
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server-linux/subscribe_trouble.md
canonical_url: https://help.tableau.com/current/server-linux/zh-tw/subscribe_trouble.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5ee75265356fcb81d2017098cf8b31c91388f035c066dcd5c32dbc7b35151d2f
description: Troubleshoot problems with subscription delivery, subscription images, and suspended subscriptions.
---
[跳至主要內容](#main-content)

# 訂閱疑難排解

## 「此電子郵件中的檢視快照無法正確呈現。」

如果您接收的訂閱出現此錯誤訊息，可能是由以下幾種原因導致的：

- **缺失認證**：某些檢視在發佈時具有嵌入的認證。如果內嵌認證現已過時或檢視在重新發佈時未包含內嵌認證，則您可能會收到以上錯誤訊息。
- **資料庫暫時癱瘓**：如果檢視具有即時資料庫連線，且資料庫在組建訂閱時暫時癱瘓，則您可能會收到以上錯誤訊息。
- **背景程序逾時**：預設情況下，處理訂閱的背景程序在轉譯檢視時，每個檢視有 30 分鐘的逾時值。如果轉譯檢視時超過此時間上限，則工作簿的下一個檢視會因為逾時導致作業失敗。大部分情況下，此預設值相當足夠。但如果背景處理程序在處理極大且非常複雜的儀表板，30 分鐘可能就不夠。您可以檢查[非資料擷取背景工作](https://help.tableau.com/current/server-linux/zh-tw/adminview_backgrnd_nonextract.htm)管理檢視，看看是否出現了這種情況。若要提高超時閾值，請使用 `tsm configuration set` `[subscriptions.timeout](https://help.tableau.com/current/server-linux/zh-tw/cli_configuration-set_tsm.htm#subscriptions_timeout)` 命令。

## 無法在電子郵件中看見影像

若要讓內容影像顯示在訂閱電子郵件中，訂閱檢視的使用者除了「檢視」權限之外，還必須具有「下載影像/PDF」權限。有關詳情，請參閱[權限](https://help.tableau.com/current/server-linux/zh-tw/permissions.htm#permissioncapabilities)。

## 無法看到擴充功能或 Pulse 物件

在 Tableau Cloud 2026.1 和更高版本中，可以下載或訂閱包含擴充功能或 Pulse 儀表板物件的檢視。此功能在 Tableau 2026.3 中進行了擴充，以包含新發佈工作簿的縮圖、資料通知電子郵件和 REST API 驅動的影像匯出。

從 Tableau Server 2026.3.1 開始，這項擴充的匯出功能可用於 Tableau Server 部署，以支援為包含擴充功能區域的檢視產生靜態輸出。此更新可產生靜態輸出，準確反映擴充功能、Web 區域、資料應用程式和影像物件。與 Tableau Cloud 類似，它支援使用者下載、訂閱、縮圖、資料驅動通知和 REST API 輸出。

在某些條件下，若未符合相容性要求，新產生的輸出可能仍會將這些基於 Web 的物件轉譯為空白。

若 Web 物件為空白，請檢查以下相容性要求：

**擴充功能類型：**

- **Tableau Cloud：**僅支援 Tableau 受信任的擴充功能（可在 Tableau Exchange 中取得）和 Pulse 儀表板物件。若儀表板使用已啟用網路的擴充功能，則該物件會在訂閱影像中顯示為空白。
- **Tableau Server：**不支援 Pulse 儀表板物件，並顯示為空白。若 Tableau Server 可以存取已啟用網路的擴充功能、自我託管或合作夥伴託管的擴充功能、網頁物件和 Web 影像物件，則支援這些功能。若網路原則或防火牆設定封鎖存取物件的內容，則該物件會顯示為空白。請與您的伺服器管理員聯絡，以確認存取權限。

**服務可用性 (Tableau Server)：**訂閱中的擴充功能和 Web 內容由 Web 內容快照服務轉譯。若管理員已停用該服務，則這些物件會顯示為空白，因為訂閱會回退至舊版影像匯出。請與您的伺服器管理員聯絡，以確認該服務已啟用。

**長時間執行的檢視或擴充功能：**複雜的 Tableau 檢視或 Web 轉譯內容需要較長的時間載入時，Web 內容快照服務可能會在轉譯完成之前擷取影像。這可能會導致快照影像顯示載入進度環或不完整的區域。為防止此問題，請使用標準效能疑難排解做法來最佳化檢視，以縮短載入時間。

**檢視狀態：**訂閱會根據該檢視的發佈版本或儲存的自訂檢視來呈現。未儲存的變更或選取不會出現在訂閱電子郵件中。

**匯出檔案格式：**擴充功能和 Pulse 物件僅在訂閱以影像格式傳遞時才會轉譯，且 PDF 附件目前不支援這些功能。此外，PNG 目前是包含擴充功能區域的 REST API 匯出唯一支援的格式；開發人員應避免為這些匯出指定 SVG 格式。

**儲存工作簿：**在 Web 製作中新增視覺效果擴充功能後，請確保已儲存工作簿，以便訂閱引擎可以存取新內容。同樣，若較舊的已發佈工作簿顯示空白縮圖，手動重新發佈即可重新整理其在 Tableau Cloud 和 Tableau Server 中的縮圖。

## 無法訂閱

如果您在 Tableau Server 上可以看到檢視並且該檢視的右上角有一個訂閱圖示 (![訂閱圖示。](/tableau/current/zh-tw/server-linux/zh-tw/Img/subscribe_icon.png))，則您可以訂閱該檢視。

需要存在以下兩項，您才能訂閱檢視：需要正確設定 Tableau Server（請參閱[管理訂閱](https://help.tableau.com/current/server/zh-tw/subscribe.htm)），並且您訂閱的檢視必須已嵌入其資料來源的認證或者根本不需要認證。後一種情況的範例連線到不需要重新整理的擷取的工作簿，或其資料位於發佈時工作簿附帶的檔案中的工作簿。嵌入認證的步驟在 Tableau Desktop 中執行（有關詳情，請參閱 [Tableau 說明](https://help.tableau.com/current/pro/desktop/zh-tw/publishing_sharing_authentication.htm)）。

## 沒有訂閱圖示

可以看到檢視但無法訂閱它。這可能會因為幾個原因發生：

- **未排程任何訂閱：**如果沒有排程任何訂閱或所有排程的訂閱均已停用，則不會出現訂閱圖示。若要設定訂閱排程，請參閱[建立或修改排程](https://help.tableau.com/current/server/zh-tw/schedule_manage_create.htm)。
- **檢視使用即時資料庫連線：**包含即時資料庫連線的檢視（當您首次按一下檢視時，將在該檢視中提示您輸入資料庫認證）不可用於訂閱。訂閱包括檢視（或工作簿）、資料和排程。為了交付檢視所需的資料，Tableau Server 需要內嵌資料庫認證或不需要認證的資料。至於即時資料庫連線，Tableau Server 沒有相關認證，只有單個使用者擁有認證。這就是為什麼您只能訂閱不需要認證或已嵌入認證的檢視的原因所在。

- **Tableau Server 設定為使用受信任的驗證：**如果 Tableau Server 設定為使用受信任的驗證，您也可能可以看到檢視但無法訂閱它（沒有訂閱圖示）。有關詳情，請參閱[確儲存取訂閱](https://help.tableau.com/current/server/zh-tw/subscribe_alert_access.htm)。

- **即時資料庫連線使用 OAuth 驗證**：如果 OAuth 認證未隨即時資料來源一起內嵌或隨使用者金鑰鏈一起儲存，或者 OAuth 重新整理權杖已過期，則使用者可能無法訂閱檢視。

## 接收的訂閱無效或「損壞」訂閱

如果除了生產執行個體，您還設定了 Tableau Server 測試或開發執行個體上的訂閱，請停用非生產執行個體上的訂閱。在所有執行個體上將訂閱保持為啟用狀態會導致您使用者接收到看起來有效但實際無法運作的訂閱，或接收到已在檢視或工作簿上取消的訂閱。

## 缺少附件

如果您的管理員已啟用，您可以將 PDF 附件新增到訂閱中。如果訂閱中遺漏 PDF 附件，可能是因為 PDF 的大小超過電子郵件伺服器大小限制，或超過伺服器管理員所設定的大小上限。在 Tableau Server 中，可透過 tsm 組態集選項 `subscriptions.max_attachment_size_megabytes` 來調整訂閱之 PDF 附件的大小上限。有關詳情，請參閱[設定伺服器事件通知](https://help.tableau.com/current/server-linux/zh-tw/email.htm)和[設定訂閱站點](https://help.tableau.com/current/server-linux/zh-tw/subscribe.htm)。

從 Tableau 2024.1 開始，可以使用自己的傳送伺服器傳送電子郵件，允許傳送含附件的最大電子郵件大小為 10MB。

若要啟用此功能，請巡覽至站台設定，找到自訂電子郵件通知區段，然後核取使用 SMTP 伺服器旁邊的方塊。

請注意：如果使用自己的傳送伺服器，Tableau 將嘗試傳送包含低於 10MB 限制的附件子集訂閱電子郵件，但這並不能保證。如果 Tableau 無法傳送附件，您將看到一則訊息，告知您附件太大而無法傳送。

## 已擱置訂閱

預設情況下，訂閱在 5 個連續流程訂閱之後暫停。若要變更在暫停之前允許發生的訂閱失敗閾值，請使用 tsm 設定選項：`backgrounder.subscription_failure_threshold_for_run_prevention`。此設定在擱置訂閱之前必要的連續失敗訂閱數量的臨界值。這是全伺服器設定。

僅伺服器管理員可設定訂閱擱置前的失敗次數閾值。有關設定此閾值的詳細資訊，請參閱[設定訂閱伺服器](https://help.tableau.com/current/server/zh-tw/subscribe.htm#suspended-subscriptions)。

預設情況下，訂閱擱置時不會向管理員傳送電子郵件，但可以透過**「我的帳戶設定」**選擇每個網站的訂閱電子郵件。

### 繼續已擱置的訂閱

管理員與訂閱擁有者可以透過下列方式繼續訂閱：

- 從「內容設定」中的「我的訂閱」索引標籤
- 從每個工作簿的「訂閱」索引標籤
- 從「工作（僅限伺服器管理員）」下的「訂閱」索引標籤

繼續訂閱後，警示失敗次數將變回零。將在下一個排定的評估時間執行下一次訂閱評估。

### 無法將訂閱頻率設定為「資料重新整理時」

若工作簿使用與已發佈擷取的連線，則可以將訂閱設定為在擷取重新整理時執行。建立或修改訂閱時，若工作簿使用以下選項，則可能看不到頻率選項：

- 多個擷取重新整理
- 即時資料連線

## 訂閱沒有到達（「傳送電子郵件時出錯。無法向 SMTP 主機傳送命令。」)

若訂閱未到達，並且 SMTP 伺服器使用的是加密 (TLS) 工作階段，則可能會在 Windows 事件檢視器中看到以上錯誤。若要將訂閱傳送到已設定 TLS 的 SMTP 伺服器，必須在 Tableau Server 上設定安全 SMTP。請參閱[設定 SMTP 設定](https://help.tableau.com/current/server-linux/zh-tw/config_smtp.htm#conf)。（如果遇到此錯誤，請附註： Tableau Server 將仍然會指明訂閱正在[「非擷取背景工作」](https://help.tableau.com/current/server/zh-tw/adminview_backgrnd_nonextract.htm)管理檢視中傳送。）

## 缺少資料品質警告或敏感度標籤

在以下情況下，訂閱電子郵件中包含資料品質警告與敏感度標籤：

- Tableau Server 或 Tableau Cloud 已取得 資料管理 授權。有關詳情，請參閱[關於 資料管理](https://help.tableau.com/current/server-linux/zh-tw/dm_overview.htm)。
- 已啟用 Tableau Catalog。有關詳情，請參閱[啟用 Tableau Catalog](https://help.tableau.com/current/server-linux/zh-tw/dm_catalog_enable.htm)。
- 在站台設定中，選取「檢視與工作簿訂閱中的高可見性資料標籤」下的核選方塊。（在之前版本中，該複選框位於「訂閱中的資料品質警告」下。）