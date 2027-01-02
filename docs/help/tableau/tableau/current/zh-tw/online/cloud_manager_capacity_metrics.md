---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 06bddb186712b8dc1421a361d1a9a536c10b9a48706b6eb42bfa9abc72f8495f
title: Tableau Cloud Manager 中的容量指標
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/online/cloud_manager_capacity_metrics.md
canonical_url: https://help.tableau.com/current/online/zh-tw/cloud_manager_capacity_metrics.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9d2a59ff376de9477c7aed2cd3fc03620d3e69271589cb15ec419c83c792dc15
description: Monitor capacity metrics in Tableau Cloud Manager to see how site capacity resources are consumed over time.
---
[跳至主要內容](#main-content)

# Tableau Cloud Manager 中的容量指標

Tableau Cloud Manager (TCM) 中的容量指標可讓雲端管理員瞭解站台容量資源隨時間的耗用情況。它們可以幫助您識別站台何時接近其限制，瞭解高使用率是常規模式還是獨立事件，並決定是否需要重新配置容量。

可以在 TCM 中的兩個位置檢閱和監視容量指標：

- **容量頁面：**顯示租用戶上所有站台過去 24 小時的耗用資料。
- **容量指標頁面：**顯示特定站台過去 24 小時和 48 小時更詳細的趨勢資料，包括其他並行指標。

## 容量頁面上的容量指標

容量頁面會顯示租用戶上所有站台的資源配置和耗用的高層級檢視。顯示的資料可反映過去 24 小時的情況。

容量頁面上的容量管理儀表板會顯示配置給每個站台的可用容量，以及目前正在耗用的容量。每個站台列都會顯示使用情況值及其針對每種容量類型的設定限制。耗用達到 Tableau 定義的閾值時，耗用會以黃色或橙色指示器醒目提示。

有關這些指示器的更多資訊，請參閱下面的[警告、嚴重和錯誤指示器](#indicators)部分。

## 容量指標頁面上的容量指標

容量指標頁面會顯示特定站台更詳細的耗用資料，涵蓋過去 24 小時和 48 小時。這個額外的時間段可幫助您區分獨立的尖峰和潛在趨勢。

要存取容量指標頁面：

1. 以雲端管理員身分登入 [Tableau Cloud Manager](https://cloudmanager.tableau.com/)。
2. 在左側瀏覽窗格中，前往容量頁面。
3. 在容量管理儀表板中，按一下要檢閱其指標的站台。
    
    ![TCM 中容量指標頁面的影像。](/tableau/current/zh-tw/online/zh-tw/Img/tcm_ccm_homepage_metrics.png)

**附註：**可以使用各種管理員工具和活動記錄檔以及容量指標資料，將站台上的特定活動與站台容量的總耗用相關聯。此類資訊可用於擷取並行、訂閱並行和流程並行。

根據容量類型，可以使用以下指標。

### 並行容量指標

並行容量指標適用於背景作業：擷取重新整理並行、訂閱並行和流程並行。它們可衡量站台並行作業容量被完全利用的持續時間。

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');margin-left: 0;margin-right: auto;" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">容量指標</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">描述</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="font-weight: bold;">表明的情況</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">最大持續並行</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">一小時內並行容量被完全使用的最高時間百分比。</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">醒目提示尖峰耗用或容量不足。<p><b>重要事項：</b>最大持續並行值大於 0% 表示在某個時刻已達到最大並行容量。較高的百分比意味著最大耗用持續發生，這可能會影響工作完成時間和向使用者提供最新資料。</p><p><b>範例</b><br>假設站台有 500 個訂閱作業設定為在週一上午 9 點執行。由於系統會同時傳送所有 500 個訂閱執行，因此會達到最大並行。每傳送一個訂閱，就會有一個新的訂閱取代它，從而讓並行限制連續 30 分鐘保持為完全使用狀態。30 分鐘後，將不再使用最大並行，其餘的訂閱將完成。檢查訂閱的容量指標時，您會看到容量指標為 50%，因為在指定的每小時視窗內訂閱並行在 60 分鐘中有 30 分鐘被完全利用。</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">持續並行中位數</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">一小時內並行容量被完全使用的時間百分比的中位數。</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">忽略極端值，並反映系統上的典型負載。使用此指標可以瞭解高並行是正常現象還是異常情況。</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1" style="font-weight: bold;">持續並行平均值</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">一小時內並行容量被完全使用的時間百分比的平均值。</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">對極端值敏感；反映系統上的一般負載趨勢。與中位數進行比較，以確定峰值是否偏離平均值。</td></tr></tbody></table>

### 使用情況指標

使用容量指標適用於速率限制的容量類型：擷取 API、發佈 API 和 VizQL 資料服務 (VDS) API。它們可衡量每小時 API 呼叫限額的使用量。

在基於容量的授權模式下，使用容量指標包括視覺效果（包括 VDS API 呼叫）和 Pulse 摘要。視覺效果容量指標會計量每小時呼叫限額已使用多少。Pulse 摘要容量指標會計量每日呼叫限額已使用多少。

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');margin-left: 0;margin-right: auto;" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">容量指標</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">描述</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="font-weight: bold;">表明的情況</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><b>最大容量使用量</b></td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">一小時內使用的容量的最高百分比。</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">醒目提示呼叫率高或容量不足。高值可能表示呼叫有失敗的風險。</td></tr></tbody></table>

## 警告、嚴重和錯誤指示器

容量和容量指標頁面使用醒目提示來幫助您快速識別需要關注的站台和容量。觸發指示器的閾值範圍在並行和使用容量類型之間不同。

**附註：**容量頁面上的警告、嚴重和錯誤指示器涵蓋過去 24 小時。容量指標頁面上的指示器僅顯示在過去 24 小時容量指標卡上，而不顯示在過去 48 小時容量指標卡上。

### 黃色指示器 - 警告

![黃色（警告）指示器的影像。](/tableau/current/zh-tw/online/zh-tw/Img/tcm_ccm_indicator_yellow.png)

- **並行容量類型：**站台的容量類型使用達到持續飽和的 50%-75% 時，會顯示黃色（警告）指示器。這是站台承受重大負載的早期跡象。
- **使用容量類型：**站台的容量類型耗用達到其配置限制的 85%-99% 時，會顯示黃色（警告）指示器。這是站台正在進行大量呼叫並接近速率限制的早期跡象。

當您看到這些指示器時，請考慮檢閱下方的[當您看到警告、嚴重或錯誤指示器時](#indicators_next_steps)部分。

### 橙色指示器 - 嚴重

![橙色（嚴重）指示器的影像。](/tableau/current/zh-tw/online/zh-tw/Img/tcm_ccm_indicator_orange.png)

- **並行容量類型：**站台的容量類型使用達到持續飽和的 76%-100% 時，會顯示橙色（嚴重）指示器。在此層級，背景作業中可能會發生隨之而來的延遲，而且使用者接收過時資料的風險很高。
- **使用容量類型：**站台的耗用達到其配置限制的 100% 時，會顯示橙色（嚴重）指示器。這表示站台已完全耗盡該類型的可用容量。發生這種情況時，呼叫可能會延遲或失敗，這可能會導致使用者中斷。

當您看到這些指示器時，我們強烈建議您檢閱下方的[當您看到警告、嚴重或錯誤指示器時](#indicators_next_steps)部分。

### 紅色指示器 - 錯誤

![紅色（錯誤）指示器的影像。](/tableau/current/zh-tw/online/zh-tw/Img/tcm_ccm_indicator_red.png)

- **所有容量類型：**站台限制彙總超過租用戶的限制時，會顯示紅色（錯誤）指示器。Creator 授權數量發生變更時，可能會發生這種情況，從而導致合規性問題。應立即透過重新配置容量來解決此問題。有關詳細資訊，請參閱 [減少站台限制訊息](https://help.tableau.com/current/online/zh-tw/cloud_manager_capacity.htm#troubleshoot_reduce_limits)。

### 當您看到警告、嚴重或錯誤指示器時

在容量管理儀表板中看到黃色、橙色或紅色醒目提示時，請查看建議欄。

具有檢閱站台限制的站台是容量重新配置的候選站台。重新配置容量時，請考慮以下事項：

- 按一下站台名稱開啟容量指標頁面，以取得更詳細的檢視。
- 對於特定站台，按一下動作功能表，並選取自訂站台限制。有關詳細資訊，請參閱 [Tableau Cloud Manager 中管理的容量](https://help.tableau.com/current/online/zh-tw/cloud_manager_capacity.htm#allocate)。

具有減少站台限制的站台應減少醒目提示的容量限制。有關詳細資訊，請參閱 [Tableau Cloud Manager 中管理的容量](https://help.tableau.com/current/online/zh-tw/cloud_manager_capacity.htm#reduce_limits)。若要減少容量限制，請參閱 [Tableau Cloud Manager 中管理的容量](https://help.tableau.com/current/online/zh-tw/cloud_manager_capacity.htm#allocate)。