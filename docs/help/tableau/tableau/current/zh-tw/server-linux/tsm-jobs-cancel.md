---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9caaa40263451bcdb2e54081ab01b27c0167b8351be71230d836588502db83e4
title: 取消 TSM 作業
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server-linux/tsm-jobs-cancel.md
canonical_url: https://help.tableau.com/current/server-linux/zh-tw/tsm-jobs-cancel.htm
source_site: help.tableau.com
content_type: documentation
content_hash: bb4c5e50006b4d6f9c6c70167fc21a2428079a60bd2b285e12da623a96c7bbad
description: Cancel TSM jobs using the web interface or CLI.
---
[跳至主要內容](#main-content)

# 取消 TSM 作業

TSM 作業可透過 TSM Web 介面或 TSM CLI 取消。TSM 作業有許多種，但只有某些作業可以在開始進行後取消。任何尚未開始的作業都可以使用 TSM CLI 取消。

**TSM Web 介面**：針對可在執行時取消的作業，「作業」對話方塊會提供「取消」選項，如下所示：

![取消正在執行的作業確認視窗。](/tableau/current/zh-tw/server-linux/zh-tw/Img/tsm-job--confirm-cancel.png)

**TSM CLI：**若要使用 TSM CLI 取消作業，請參閱 [tsm jobs](https://help.tableau.com/current/server-linux/zh-tw/cli_jobs_tsm.htm)。

有關一般 TSM 作業的詳情，請參閱 [Tableau 服務管理員作業](https://help.tableau.com/current/server-linux/zh-tw/tsm-jobs.htm)。

## 取消進行中的作業

只有某些工作在已執行後還能取消：清理、停用檔案存放區、產生備份、重啟伺服器、啟動伺服器 .取消行為可能會因作業和取消作業時的狀態而異。以下將詳細說明：

- **清理：**若取消清理作業，這將停止為進行清理所啟動的任何服務。根據取消時間，某些檔案可能會遭到刪除，而某些檔案可能尚未刪除，因而導致出現部分清理的情況。
- **停用檔案存放區：**若取消此作業，Tableau Server 檔案存放區拓撲將恢復到開始停止程序之前的狀態。
- **產生備份：**若取消此作業，則將會停止任何用於備份的服務，且 Tableau Server 將嘗試刪除作為備份程序一部分所建立的任何檔案。
- **重新啟動伺服器：**
    - 當 Tableau Server 程序停止時將取消作業：作業已取消，但服務將嘗試進入已停止狀態。
    - 當 Tableau Server 程序重新啟動時將取消作業：作業已取消，但服務將嘗試重新啟動。
- **啟動伺服器：**作業將取消，但處理程序仍將嘗試啟動。
- **停止伺服器：**作業將取消，但服務仍將嘗試停止。

以下是一些您可能要取消工作的主要原因：

1. 由於一次只能執行一項 tsm 作業，因此如果您必須執行另一項作業，就可能必須取消目前的作業。
2. 如果正在執行的作業包含您不打算對 Tableau Server 進行的變更。