---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 64147e0014a82b572e593e509406f85cea3b4a5655612e1e69c6b6a7e479dbde
title: 遠端存取狀態
collection: tableau
version: next
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/next/zh-tw/server-linux/service_remote.md
canonical_url: https://help.tableau.com/v0.0/server-linux/zh-tw/service_remote.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a2ed9c9aa00689c06dce603d9eae17cc6ef4593dcc6828e6f36135db8a6703c3
description: Grant remote access to the Tableau Server status page.
---
[跳至主要內容](#main-content)

# 遠端存取狀態

**附註：**本文中的資訊引用 Tableau Server 狀態頁面。有關 Tableau Server 狀態頁面和 TSM 狀態頁面的資訊，請參閱[檢視伺服器處理序狀態](https://help.tableau.com/v0.0/server-linux/zh-tw/service_viewstatus.htm)。

您必須是 Tableau Server 管理員才能查看「伺服器狀態」頁面，但您可以授予對其他電腦的遠端存取權限，以允許非管理員使用者和初始 Tableau Server 節點以外的電腦存取「狀態」表的電腦可讀 (XML) 版本 。您可以這樣做的一個原因是因為您處於遠端監視過程中。

授予對 Tableau Server 狀態的遠端存取權限：

1. 以管理員身分開啟命令提示字元，然後鍵入以下內容：
    
    ```
    tsm configuration set -k wgserver.systeminfo.allow_referrer_ips -v <ip address>
    ```
    
    在上面的命令中，`<ip address>` 是您要為其啟用 Tableau Server 狀態 XML 遠端存取權限的電腦的 IPv4 位址。
    
    例如：
    
    ```
    tsm configuration set -k wgserver.systeminfo.allow_referrer_ips -v 10.32.139.31
    ```
    
    如果要為多台電腦啟動遠端存取權限，請使用逗號分隔每個 IP 位址。
    
    ```
    tsm configuration set -k wgserver.systeminfo.allow_referrer_ips -v 10.32.139.31,10.32.139.35
    ```
2. 提交設定變更：
    
    tsm pending-changes apply
    
    如果擱置組態需要重新啟動伺服器，`pending-changes apply` 命令將顯示提示，讓您知道即將重新啟動。即使伺服器已停止，也會顯示提示，但在這種情況下不會重新啟動。您可以使用 `--ignore-prompt` 選項隱藏提示，但這樣做不會改變重新啟動行為。如果變更不需要重新啟動，則不會出現提示即可套用變更。有關詳情，請參閱 [tsm pending-changes apply](https://help.tableau.com/v0.0/server-linux/zh-tw/cli_pending-changes.htm#pending-changes-apply)。
    
    現在，IP 位址已新增的電腦上的使用者可以查看 Tableau 處理序狀態，方法是在瀏覽器或命令列中輸入 URL`http://<server>/admin/systeminfo.xml`（例如 `curl http://jsmith/admin/systeminfo.xml`）。
    
    如果 Tableau Server 已設定為與負載平衡器或代理伺服器搭配使用，請使用初始 Tableau Server 節點的主機名稱或 IP 位址存取狀態頁的 XML 版本。

有關返回的 XML 的詳細資訊，請參閱[以 XML 形式獲取處理序狀態](https://help.tableau.com/v0.0/server-linux/zh-tw/service_status_xml.htm)。