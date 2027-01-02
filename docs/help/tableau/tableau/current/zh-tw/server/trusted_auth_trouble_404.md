---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0888f6c5e8fc7ce2da06af9bd05fc742d2a8cae030eec44724fcc7a192e42e75
title: HTTP 404 – 未找到檔案
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server/trusted_auth_trouble_404.md
canonical_url: https://help.tableau.com/current/server/zh-tw/trusted_auth_trouble_404.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 47336f1553a64bf1979cf7d13c6e533bbc5a54f5232bf9bf7445cf95bb791338
description: Understand the HTTP 404 File Not Found error in trusted authentication.
---
[跳至主要內容](#main-content)

# HTTP 404 – 未找到檔案

如果您的程式碼引用不存在的 Tableau Server URL，就可能會收到此錯誤。例如，您的 Web 伺服器可能會構造一個網頁嘗試檢索時找不到的無效 URL。

產生此錯誤的另一個原因是，您是否未輸入[向 Tableau Server 新增受信任的 IP 位址或主機名稱稱](https://help.tableau.com/current/server/zh-tw/trusted_auth_trustIP.htm) 中所指定的 Web 伺服器。如果您已輸入信任的 Web 伺服器，請確認 IP 位址或主機名稱是否正確。