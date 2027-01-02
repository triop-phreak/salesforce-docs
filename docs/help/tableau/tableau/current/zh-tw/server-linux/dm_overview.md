---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 960735d7b327e3e51dd6b34587f6130d6a475cfa668d6775e37775171947704e
title: 關於 資料管理
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server-linux/dm_overview.md
canonical_url: https://help.tableau.com/current/server-linux/zh-tw/dm_overview.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7f27181997074d94e1d5c31995449670e1f330cab1eaf993ca1fc61ff69e1c02
description: "Overview of Data Management features: Catalog, Prep Conductor, and virtual connections."
products:
  - Tableau Data Management
---
[跳至主要內容](#main-content)

# 關於 資料管理

**重要提示：**從 2024 年 9 月 16 日開始，進階管理將不再作為獨立的附加元件選項出售。資料管理功能僅在您先前已購買資料管理功能，或已購買以下特定授權版本後可用：Tableau Enterprise、Tableau Cloud+ 或 Tableau+ Bundle（適用於 Tableau Cloud），或 Tableau Enterprise 或 Tableau Server+（適用於 Tableau Server）。

資料管理 是一系列特性和功能的集合，可協助客戶在其 Tableau Server 或 Tableau Cloud 環境中管理 Tableau 內容和資料資產。

從 Tableau Server 2019.1 和 Tableau Cloud 2019.3 開始，Tableau Prep Conductor 可用於排程和監視流程。

從 Tableau 2019.3 開始， 已在 資料管理 中包含 Tableau Catalog，讓您可以在資料管理空間中使用各種附加功能。您可以使用 Tableau Catalog 探索資料、統籌管理資料資產、傳達資料品質、執行影響分析，以及追蹤用於 Tableau 內容中的資料歷程。

從 Tableau 2021.4 開始，已在 資料管理 中新增更多管理和安全功能：虛擬連線和資料原則。使用虛擬連線編輯器，您可以建立：

- 虛擬連線，可提供可共用的資料集中存取點。
- 資料原則，可在連線層級套用資料列層級安全性。

## 資料管理 功能

下表列出了 資料管理 的功能，包括 Tableau Catalog、Tableau Prep Conductor、虛擬連線和資料原則。

### Tableau Catalog

<table style="width: 100%;" class="table--plain"><colgroup><col style="width: 25%;"><col style="width: 25%;"><col style="width: 50%;"></colgroup><thead><tr><th><strong>功能</strong></th><th colspan="2">描述</th></tr></thead><tbody><tr><td><a href="https://help.tableau.com/current/server-linux/zh-tw/dm_perms_assets.htm#perms" class="xref">中繼資料上的權限</a></td><td colspan="2">您可使用 <span class="mc-variable Variables.DM_catalog variable">Tableau Catalog</span> 控制哪些人可以查看和管理外部資產，以及哪些中繼資料會透過歷程顯示。</td></tr><tr><td>擴展的連線體驗 - 資料探索</td><td colspan="2">無論是在 Web 或 <a href="https://help.tableau.com/current/pro/desktop/zh-tw/examples_tableauserver.htm" target="_blank">Tableau Desktop</a> 中製作，您現在都可以搜尋和連線到您的 <a href="https://help.tableau.com/current/server/zh-tw/creator_connect.htm" target="_blank">Tableau Server</a> 或 <a href="https://help.tableau.com/current/online/zh-tw/creator_connect.htm" target="_blank">Tableau Cloud</a> 網站上發行資料來源及工作簿所使用的特定資料庫和表。</td></tr><tr><td><a href="https://help.tableau.com/current/pro/desktop/zh-tw/search.htm">擴展的搜尋</a></td><td colspan="2"><span class="mc-variable Variables.DM_catalog variable">Tableau Catalog</span> 展開搜尋，以包括基於欄、資料庫和資料表的結果。</td></tr><tr><td><a href="https://help.tableau.com/current/pro/desktop/zh-tw/tags.htm" target="_blank">標記外部資產</a></td><td colspan="2">可以使用標籤對 Tableau Server 和 Tableau Cloud 上的項目進行分類，以幫助使用者篩選外部資產（資料庫、檔案表和欄）。</td></tr><tr><td><a href="https://help.tableau.com/current/server/zh-tw/datasource_certified.htm" target="_blank">認證資料庫和表</a></td><td colspan="2">透過認證資料庫和表，幫助使用者尋找符合您設定之標準的受信任資料。</td></tr><tr><td><a href="https://help.tableau.com/current/server/zh-tw/dm_dqw.htm">設定資料品質警告</a></td><td colspan="2">您可以設定警告來警告使用者資料品質問題，例如陳舊或已棄用的資料。</td></tr><tr><td><a href="https://help.tableau.com/current/server/zh-tw/dm_lineage.htm" target="_blank">歷程和影響分析</a></td><td colspan="2">「歷程」工具會追蹤您資料的來源。您可以用它來分析變更對您資料的影響、識別哪些使用者可能會受到影響，以及<a href="https://help.tableau.com/current/server/zh-tw/dm_lineage.htm#email" target="_blank">傳送電子郵件給擁有者</a>（工作簿、資料來源或流程）或是聯絡人（資料庫或表），以告知與資料相關的更新。</td></tr><tr><td><a href="https://help.tableau.com/current/pro/desktop/zh-tw/data_explore_analyze_interact.htm#use-data-details-to-see-visualization-information">資料詳細資訊</a></td><td colspan="2">可讓使用者透過查看有關所使用資料的資訊，更深入瞭解已發布的視覺效果。</td></tr><tr><td><a href="https://help.tableau.com/current/pro/desktop/zh-tw/qs_content_page.htm#add-or-edit-descriptions">新增描述到資產</a></td><td colspan="2">透過新增描述到資料庫、表和欄，幫助使用者尋找所需的資料。</td></tr><tr><td rowspan="3">開發人員資源</td><td><a href="https://help.tableau.com/current/api/rest_api/zh-tw/REST/rest_api_ref_metadata.htm" target="_blank">Tableau REST API 中繼資料方法</a></td><td>以程式設計方式新增、更新並移除外部資產；然新增其他中繼資料到 Tableau 內容和外部資產，例如描述。</td></tr><tr><td><a href="https://help.tableau.com/current/api/metadata_api/zh-tw/index.html" target="_blank">Tableau 中繼資料 API</a></td><td><p>以程式設計方式查詢發佈至 Tableau Server 或 Tableau Cloud 內容的中繼資料。在 Tableau Server REST API 中使用<a href="https://help.tableau.com/current/api/rest_api/zh-tw/REST/rest_api_ref_metadata.htm" target="_blank">中繼資料方法</a>，以程式設計方式更新特定中繼資料。</p><p>（附註：<span class="mc-variable Variables.TabsProductOnline variable">Tableau Cloud</span> 需要 <span class="mc-variable Variables.DM_sku variable">資料管理</span> 才能存取中繼資料 API，但 <span class="mc-variable Variables.TabsProductServer variable">Tableau Server</span> 不需要。這項要求開始於 Tableau Cloud 2026 年 10 月版本。若您當時使用的是沒有 <span class="mc-variable Variables.DM_sku variable">資料管理</span> 的中繼資料 API，您可以繼續使用至 2027 年 6 月。）</p></td></tr><tr><td><a href="https://help.tableau.com/current/api/metadata_api/en-us/docs/meta_api_start.html#explore-the-metadata-api-schema-using-graphiql" target="_blank">GraphiQL</a></td><td><p>使用名為 GraphiQL 的互動式瀏覽器中工具探索與測試中繼資料 API 結構描述與查詢。</p><p>（附註：<span class="mc-variable Variables.TabsProductOnline variable">Tableau Cloud</span> 需要 <span class="mc-variable Variables.DM_sku variable">資料管理</span> 才能存取 GraphiQL，但 <span class="mc-variable Variables.TabsProductServer variable">Tableau Server</span> 不需要。這項要求開始於 Tableau Cloud 2026 年 10 月版本。若您當時使用的是沒有 <span class="mc-variable Variables.DM_sku variable">資料管理</span> 的中繼資料 API，您可以繼續使用至 2027 年 6 月。）</p></td></tr></tbody></table>

### Tableau Prep Conductor

| 功能 | 描述 |
| --- | --- |
| [Tableau Cloud](https://help.tableau.com/current/online/zh-tw/prep_conductor_online_schedule_flow_task.htm) 或 [Tableau Server](https://help.tableau.com/current/server/zh-tw/prep_conductor_schedule_flow_task.htm) 說明中的排程流程工作。 | 您可以建立排定的流程工作，在特定時間或定期執行流程。 |
| [監視流程健康情況和效能](https://help.tableau.com/current/server-linux/zh-tw/prep_conductor_monitor_flow.htm) | 在網站或伺服器層級設定流程失敗時的電子郵件通知、檢視和繼續暫停的流程工作，以及查看錯誤和警告。 |
| [流程的管理檢視](https://help.tableau.com/current/server-linux/zh-tw/prep_conductor_admin_views.htm) | 使用管理檢視來監視與流程相關的活動、效能歷程記錄以及伺服器或網站層級使用的磁碟空間。 |
| Tableau REST API - [流程方法](https://help.tableau.com/current/api/rest_api/en-us/REST/rest_api_ref_flow.htm) | 以程式設計方式排程流程。 |

### 虛擬連線和資料原則

| 功能 | 描述 |
| --- | --- |
| [建立虛擬連線](https://help.tableau.com/current/server-linux/zh-tw/dm_vconn_create_conn.htm) | 一種 Tableau 內容類型，可讓您建立到精選資料的可共用、可重複使用的連線。 |
| [為資料列層級安全性建立資料原則](https://help.tableau.com/current/server-linux/zh-tw/dm_vconn_create_rlspolicy.htm) | 使用虛擬連線編輯器可建立具有原則條件的資料原則，這些原則會將資料列層級安全性套用於連線層級的資料。 |
| [以使用者身分使用預覽測試資料列層級安全性](https://help.tableau.com/current/server-linux/zh-tw/dm_vconn_test_preview.htm) | 以使用者身分使用預覽測試資料原則，以確保使用者只能看到他們自己的資料。 |
| [為虛擬連線排程擷取重新整理](https://help.tableau.com/current/server-linux/zh-tw/dm_vconn_extract.htm) | 為連線中的資料表建立擷取重新整理排程，確保使用該虛擬連線的任何內容的資料均為最新狀態。 |

## 此區段的其他文章