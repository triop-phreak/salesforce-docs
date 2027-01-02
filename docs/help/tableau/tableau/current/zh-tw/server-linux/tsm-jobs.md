---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 33f4d1ca09481f88df256d22e2998c9d3611bd53ebbad2c655d3e65d928b1259
title: Tableau 服務管理員作業
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server-linux/tsm-jobs.md
canonical_url: https://help.tableau.com/current/server-linux/zh-tw/tsm-jobs.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b8ffd3d8663daf1819586356e2c2e78f010f368c66ccec5daa2cf969a224d1a4
description: Understand TSM jobs that configure and maintain Tableau Server.
---
[跳至主要內容](#main-content)

# Tableau 服務管理員作業

TSM 作業是協助設定和維護 Tableau Server 的管理工作。這些作業由 Tableau 服務管理員執行。

以下是一些關鍵的 TSM 作業：

- **清理**：向 Tableau Server 發佈清理命令時，將建立此作業。清理命令會刪除舊記錄檔案和暫存檔案。有關 TSM CLI 清理命令的詳情，請參閱 [tsm maintenance](https://help.tableau.com/current/server-linux/zh-tw/cli_maintenance_tsm.htm#tsm-maintenance-cleanup)。
- **部署**：建立此作業是為了套用您對 Tableau Server 進行的任何組態更新。這可以通過 TSM Web 介面或 TSM CLI 啟動。有關 TSM CLI 命令的詳情，請參閱 [tsm pending-changes](https://help.tableau.com/current/server-linux/zh-tw/cli_pending-changes.htm)。以下是組態更新的幾個範例：啟用 SSL、啟用執行身分使用者以及伺服器拓撲變更。
    
    取決於拓撲變更的數量以及複雜度，此作業花費的時間可能比上次成功執行的時間更長。例如，若先前的變更為熱拓撲變更，而目前的變更不是，則目前的作業可能需要比上次作業更長的時間才能完成。
- **產生備份：**向 Tableau Server 發佈備份命令時，將建立此作業。備份命令會建立 Tableau 資料的備份檔案（檔案存放區和存放庫中的資料）。有關 TSM CLI 備份命令的詳情，請參閱 [tsm maintenance backup](https://help.tableau.com/current/server-linux/zh-tw/cli_maintenance_tsm.htm#tsm)。
    
    完成備份作業的時間取決於需要備份的資料量。如果要備份的資料量比上次進行此作業時有所增加，則完成作業的時間將比上一次長。
- **初始化 Tableau Server：啟動**此作業以便在安裝程序中初始化 Tableau Server。有關 TSM CLI 命令的詳情，請參閱 [tsm initialize](https://help.tableau.com/current/server-linux/zh-tw/cli_initialize_tsm.htm)。
- **還原**：向 Tableau Server 發佈清理命令時，將建立此作業。還原命令可還原 Tableau Server 資料備份檔案。有關 TSM CLI 還原命令的詳情，請參閱 [tsm maintenance](https://help.tableau.com/current/server-linux/zh-tw/cli_maintenance_tsm.htm#tsm-maintenance-restore)。完成還原作業的時間取決於備份檔案的大小。如果備份檔案大於先前的檔案，則還原作業將需要更多時間才能完成。
- **啟動伺服器**：建立此作業是為了啟動所有已停止的 Tableau Server 程序。這可以通過 TSM Web 介面或 TSM CLI 啟動。有關 TSM CLI 命令的詳情，請參閱 [tsm start](https://help.tableau.com/current/server-linux/zh-tw/cli_start_tsm.htm)。
- **停止伺服器**：建立此作業是為了停止所有執行中的 Tableau Server 程序。這可以通過 TSM Web 介面或 TSM CLI 啟動。有關 TSM CLI 命令的詳情，請參閱 [tsm stop](https://help.tableau.com/current/server-linux/zh-tw/cli_stop_tsm.htm)。

## 取消 tsm 作業

您可以透過 TSM Web 介面或使用 TSM CLI 取消作業。有關詳情，請參閱[取消 TSM 作業](https://help.tableau.com/current/server-linux/zh-tw/tsm-jobs-cancel.htm)。

## 此區段的其他文章