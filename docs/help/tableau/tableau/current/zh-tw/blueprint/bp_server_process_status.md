---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 35b532df76dae8b996f8c69d6c17bc42750f1bc6ed50e04f5ffde59189c7f3c9
title: Tableau Server 程序狀態
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/blueprint/bp_server_process_status.md
canonical_url: https://help.tableau.com/current/blueprint/zh-tw/bp_server_process_status.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b6ecf8c1b36ab4e052695c5dc5400f1b5397353606f25653f7d1e51d5be98796
description: Blueprint reference for interpreting Tableau Server process statuses such as Active, Busy, and Passive.
---
[跳至主要內容](#main-content)

# Tableau Server 程序狀態

> [!TIP]
> 
> 此內容是 Tableau Blueprint 的一部分，這是一個成熟度架構，可讓您放大並改進組織使用資料推動影響的方式。請使用我們的[評估](https://www.tableau.com/zh-tw/learn/webinars/tableaus-blueprint-self-assessment)開啟您的旅程。

注意：此主題僅適用於 Tableau Server。

Tableau Server 正常執行時，大多數程序將顯示為「主動」、「忙碌」或「被動」(存放庫)。下列清單顯示可能的程序狀態：

- 主動 - 該程序按預期執行。如需可能的主動狀態的詳細資訊，請參閱 [Tableau Server 流程疑難排解](https://help.tableau.com/current/server/zh-tw/service_status_troubleshoot.htm)中的檔案存放區。

- 忙碌 - 程序正在完成某些任務。如需詳細資訊，請參閱 [Tableau Server 流程疑難排解](https://help.tableau.com/current/server/zh-tw/service_status_troubleshoot.htm)中的檔案存放區和存放庫。

- 被動 - 存放庫處於被動模式。

- 未授權 - 該程序未經授權。

- 關閉 - 該程序已關閉。此項的含義取決於程序。

- 狀態不可用 - Tableau Server 無法確定程序的狀態。

若要尋找程序的狀態，請移至 [Tableau Server 狀態頁面](https://help.tableau.com/current/server/zh-tw/service_viewstatus.htm)或 [Tableau 服務管理員狀態頁面](https://help.tableau.com/current/server/zh-tw/sign_in_tsm.htm)。這些頁面包括 Tableau Server 程序，以及在程序未按預期執行時可用的疑難排解文件連結。如果將滑鼠指標暫留在處理序的狀態指標上，工具提示會顯示節點名稱和處理序在其上執行的連接埠。  
  
![/var/folders/9n/n72\_qt994kb\_ds5srmg219ld6pmw9\_/T/com.microsoft.Word/WebArchiveCopyPasteTempFiles/1\_updated.png](/tableau/current/zh-tw/blueprint/zh-tw/Img/bp_server_process_status_635x369.png)

[Resource Monitoring Tool](https://help.tableau.com/current/server/zh-tw/rmt-intro.htm) 屬於 [Tableau Advanced Management](https://help.tableau.com/current/server/zh-tw/itm_intro.htm) 授權的一部分，自 2019.3 版起，此工具會透過網路使用者介面提供處理狀態等所有功能，讓使用者能全方位掌握 Tableau Server 的健康狀態。Resource Monitoring Tool 每隔 15 秒 (預設) 輪詢一次 Tableau Server 的 http://{TableauServerUrl}/admin/systeminfo.xml 頁面以檢查狀態。如果狀態在三個連續的輪詢間隔中處於離線狀態，或在 30 秒內未回覆，則將建立重大事件。如需詳細資訊，請按一下[環境關閉](https://help.tableau.com/current/server/zh-tw/rmt-incidents-environment-down.htm)。

若要與外部企業監控工具整合，請使用 TSM REST API 取得每個程序的[狀態](https://help.tableau.com/v0.0/api/tsm_api/zh-tw/docs/tsm-reference.htm#status)。

最佳做法建議：

如果發生錯誤，請在線上說明中檢閱 [Tableau Server 流程疑難排解](https://help.tableau.com/current/server/zh-tw/service_status_troubleshoot.htm)，並在需要聯絡 Tableau 支援尋求更多協助時取得記錄快照。