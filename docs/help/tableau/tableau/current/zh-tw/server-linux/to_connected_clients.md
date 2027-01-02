---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 59efb370edcedc341efb296c80bda097e4aae22bc9ecee80afdba55db63ccd4c
title: 直接從連線的用戶端中存取網站
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server-linux/to_connected_clients.md
canonical_url: https://help.tableau.com/current/server-linux/zh-tw/to_connected_clients.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9c7e8ca096891fc762ef5ac3a25879c149b5e1f66aab3e51a977ba2d843070c6
description: Manage direct access to sites from connected Tableau clients.
---
[跳至主要內容](#main-content)

# 從連線的用戶端中存取網站

預設情況下，Tableau Server 允許使用者直接從 Tableau _用戶端_存取站台。使用者首次從用戶端中登入時提供認證後即可允許此類存取。在這種情況下，用戶端是指可與 Tableau Server 交換資訊的 Tableau 應用程式或服務。Tableau 用戶端的範例包括 Tableau Desktop、Tableau Prep Builder 與 Tableau Mobile。

Tableau Server 透過建立安全 重新整理權杖建立_已連線用戶端_，該權杖在使用者從用戶端中登入時唯一識別使用者。