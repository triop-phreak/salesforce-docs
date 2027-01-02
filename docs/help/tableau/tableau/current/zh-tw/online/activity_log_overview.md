---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7554faa0417ce3f7e4169f8b797cf9aaa2419bcbadec234c48b4b520ac01955c
title: 活動記錄檔
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/online/activity_log_overview.md
canonical_url: https://help.tableau.com/current/online/zh-tw/activity_log_overview.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 702ec72a339de6ec1d8af146babad274d30cd294c717bc01c349f3ceac9cc183
description: Overview of Activity Log tenant and site events used to audit Tableau Cloud activity, with retention details.
products:
  - Tableau Advanced Management
---
[跳至主要內容](#main-content)

# 活動記錄檔

> [!TIP]
> 
> **重要提示：**在 2026 年 3 月 16 日至 3 月 31 日期間，Tableau Cloud 中的活動記錄檔功能已移轉至 Hyperforce。有關所需的原則更新和新資料夾結構的詳細資訊，請參閱[關於 Hyperforce 移轉](https://help.tableau.com/current/online/zh-tw/activity_log_setup.htm#hyperforce-migration)。

Tableau Cloud 會將租用戶和站台活動的事件記錄檔記錄為 JSON 文字檔案。您的授權版本決定存取記錄檔的方式、記錄檔更新頻率以及資料保留時長。有關詳細資訊，請參閱[事件更新頻率和資料保留](#update-frequency-and-data-retention)。

使用這些記錄檔可以：

- **檢視和分析事件資料：**存取 Tableau Cloud 的詳細事件資料，擷取合規性資訊，並追蹤租用戶和站台上的活動。所有事件都包含時間戳記和動作項目的 ID，若相關，還包含受影響內容的 ID。
- **稽核權限變更：**追蹤和稽核權限變更，例如從群組中新增或移除使用者、在專案之間移動內容以及明確變更內容權限。這對於實作強有力的合規控制至關重要。
- **補充管理員洞察：**增強管理員洞察和管理員檢視提供的資訊，以追蹤站台活動和使用情況指標。可以將活動記錄檔資料與監視工具（例如 Splunk 或 Amazon EventBridge）整合，以查詢記錄檔欄位並回答問題，例如使用者執行的最後 10 個動作、誰最後對內容執行了事件以及對內容執行的最後動作是什麼。活動記錄檔資料也可以匯入到雲端資料倉儲進行分析，例如 Snowflake、Data Bridge、Google BigQuery。

若您有 Tableau Enterprise 或 Tableau+ 授權，還可以透過 Tableau Cloud Manager REST API 存取實體快照。這些是一種單獨的資料類型，可擷取站台內容、使用者和關係在某個時間點的完整狀態。實體快照無法透過活動記錄檔 S3 整合取得。有關詳情，請參閱[使用實體快照](https://help.tableau.com/current/online/zh-tw/activity_log_entity_snapshots.htm)。

## 存取活動記錄檔事件

在進入活動記錄檔之前，瞭解 Tableau Cloud 中的不同事件類型以及如何存取它們非常重要。

### 租用戶事件

租用戶事件會記錄 Tableau Cloud Manager (TCM) 中發生的變更。這些事件包括指派使用者站台角色、變更站台角色容量限制以及監視跨站台的授權耗用等活動。具有雲端管理員角色的使用者可以使用 TCM REST API 中的平台資料方法來取得租用戶事件。有關更多資訊，請參閱 TCM REST API 參考中的[平台資料](https://help.tableau.com/current/api/cloud-manager/zh-tw/docs/platform_data.html)。

有關租用戶事件的完整清單，請參閱[活動記錄檔租用戶事件類型參考](https://help.tableau.com/current/online/zh-tw/activity_log_tenant_schema.htm)。

### 站台事件

站台事件會記錄 Tableau 站台內發生的變更。這些事件包括登入成功和失敗、權限變更以及使用者與內容的互動等活動。

可以透過兩種方式取得站台事件：

- **TCM REST API：**使用平台資料方法。您必須是雲端管理員才能使用此 API。有關更多資訊，請參閱 TCM REST API 參考中的[平台資料](https://help.tableau.com/current/api/cloud-manager/zh-tw/docs/platform_data.html)。
- **Amazon S3：**設定活動記錄檔，將記錄檔資料傳送至 Amazon Simple Storage Service (S3) 儲存貯體進行分析。有關詳細資訊，請參閱[設定活動記錄](https://help.tableau.com/current/online/zh-tw/activity_log_setup.htm)。

有關站台事件的完整清單，請參閱[活動記錄檔站台事件類型參考](https://help.tableau.com/current/online/zh-tw/activity_log_schema.htm)。

## 事件更新頻率和資料保留

根據您的授權版本，記錄檔更新頻率和資料保留期限的值有所不同。

<table style="mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><thead><tr class="TableStyle-Basic-Border-Head-Header1"><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">&nbsp;</th><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">Tableau（預設）</th><th class="TableStyle-Basic-Border-HeadD-Column1-Header1">Advanced Management、Tableau Enterprise 和 Tableau+</th></tr></thead><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td style="background-color: #d3d3d3;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td><td style="background-color: #d3d3d3;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td><td style="background-color: #d3d3d3;" class="TableStyle-Basic-Border-BodyD-Column1-Body1">&nbsp;</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>存取方法</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Tableau Cloud Manager REST API</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>Tableau Cloud Manager REST API</p><p>客戶管理的 Amazon S3 儲存貯體</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #d3d3d3;">&nbsp;</td><td style="background-color: #d3d3d3;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td><td style="background-color: #d3d3d3;" class="TableStyle-Basic-Border-BodyD-Column1-Body1">&nbsp;</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>更新頻率</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1 天*</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">少於 15 分鐘</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #d3d3d3;">&nbsp;</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #d3d3d3;">&nbsp;</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #d3d3d3;">&nbsp;</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>資料保留</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">14 天</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>365 天</p><ul><li><p>TCM REST API 平台資料方法的資料保留期限從 2025 年 12 月 2 日開始。若從 Tableau 授權版本升級至 Enterprise 或 Tableau+ 授權，最多可存取 365 天的歷程記錄資料。</p></li><li><p>Amazon S3 的資料保留期限取決於儲存貯體的 S3 生命週期設定。有關更多資訊，請參閱 AWS 說明中的<a href="https://docs.aws.amazon.com/zh_tw/AmazonS3/latest/userguide/how-to-set-lifecycle-configuration-intro.html" target="_blank">設定儲存貯體的 S3 生命週期組態</a>。</p></li></ul></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"></tr><tr class="TableStyle-Basic-Border-Body-Body1"></tr></tbody></table>

**\*附註：**記錄檔會每日進行批次處理，通常在午夜過後數小時送達前一日活動的記錄檔。可用時間基於站台所在 pod 的本機時區。例如，託管在 prod-useast-a 上的站台，其記錄檔的可用時間基於美國東部時間。

## 此區段的其他文章