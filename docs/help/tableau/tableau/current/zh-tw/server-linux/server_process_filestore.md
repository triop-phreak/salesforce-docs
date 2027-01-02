---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4c8c98bb5f9813457110e0b1ef082488dd70d24523dcc74aadca71835301f28e
title: Tableau Server 檔案存儲
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server-linux/server_process_filestore.md
canonical_url: https://help.tableau.com/current/server-linux/zh-tw/server_process_filestore.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 65ee77879c601f7f1f017876449926ea342c858c6fa63793660b90dbde87e4f8
description: Understand the Tableau Server File Store process for storing extracts.
---
[跳至主要內容](#main-content)

# Tableau Server 檔案存儲

本主題介紹檔案存放區設定為在 Tableau Server 上本機執行時的處理序。但是，檔案存放區可以在本機執行，也可以在 Tableau Server 的外部執行。有關 Tableau Server 外部檔案存放區的詳情，請參閱 [Tableau Server 外部檔案存放區](https://help.tableau.com/current/server-linux/zh-tw/server_external_filestore_storage.htm)。

Tableau Server File Store 處理序控制擷取的存儲。安裝檔案存放區時，除非節點已經具有資料引擎的執行個體，否則也會安裝 Data Engine 的執行個體。在高可用 (HA) 環境中，File Store可確保擷取與其他存儲檔案節點同步，以便它們在一個檔案存儲節點停止執行時可用。

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>處理序</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">File Store</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>狀態</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">可在 [狀態] 頁面上查看 File Store處理序的狀態。有關詳情，請參閱<a href="https://help.tableau.com/current/server-linux/zh-tw/service_viewstatus.htm" class="xref">檢視伺服器處理序狀態</a>。</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>記錄</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">File Store 處理序產生的記錄位於 <code><code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code>filestore</code> 中。有關詳情，請參閱<a href="https://help.tableau.com/current/server-linux/zh-tw/logs_loc.htm" class="xref">Tableau Server 記錄檔和記錄檔位置</a>。</td></tr></tbody></table>

## decommission 命令

如果您希望或需要移除檔案存放區，您首先必須停止使用檔案存放區，請使用 `tsm topology filestore decommission` 命令。如果您還未停止使用就嘗試移除檔案存放區，系統會要求您先停止使用。停止使用會使檔案存放區進入唯讀模式，並將執行個體中包含的任何不重複資料複製到叢集中的其他檔案存放區。在停止使用檔案存放區執行個體時，這項程序會顯示在「狀態」頁面上，一旦所有不重複內容都複製到其他檔案存放區節點後，停止使用的節點就會顯示為已可移除。

### 在檔案存放區的位置與管理控制器相同時予以停止使用

如果檔案存放區與 TSM 管理控制器位於同一節點上，Tableau 備份速度最快。如果要移除與控制器位置相同的檔案存放區執行個體，系統會提醒您備份效能將受影響。