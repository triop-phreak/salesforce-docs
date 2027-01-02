---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4c4c5eb4c226492e68270453121688e7ad4259ee4654e2273eb9d853817535df
title: 管理站台角色數限制
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server-linux/site_role_limit.md
canonical_url: https://help.tableau.com/current/server-linux/zh-tw/site_role_limit.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8cb5ecc9eec8a698534f3ea1a5b6f9757abe69c0051885b9296ecd8e7fdea7fc
description: Set maximum license limits per site role on a Tableau Server site.
---
[跳至主要內容](#main-content)

# 管理站台角色數限制

伺服器管理員可以建立站台角色數限制，設定可在指定網站上使用的每種授權類型（Creator、Explorer 或 Viewer）數量上限。伺服器管理員設定站台角色數限制後，網站管理員可以將使用者新增至該站台角色數限制（從而自動使用授權）。如果使用者是跨伺服器之多個站點的成員，則該使用者將計入每個站台的角色限制，但只會使用一個授權（對應於他們在伺服器上擁有的最高站台角色）。伺服器管理員不會計入站台角色數限制。

如需瞭解有關每個站台角色功能的詳情，請參閱 Tableau Server 說明[授權概觀](https://help.tableau.com/current/server-linux/zh-tw/license_server_overview.htm#userbased-licenses)中的「基於使用者的授權」。有關伺服器管理員如何設定站台角色數限制的詳情，請參閱[站點設定參考](https://help.tableau.com/current/server-linux/zh-tw/sites_add.htm)。

## 在網站上建立角色數限制

允許網站管理員管理其使用者之前，您可以先檢視伺服器授權，確定如何在整個伺服器中分配授權，或為伺服器的新使用者新增容量。

伺服器管理員可以透過 Web UI 中的「設定」頁或透過 [REST API](https://help.tableau.com/v2020.1/api/rest_api/en-us/REST/rest_api_whats_new.htm#whats-new-rest-api-37-for-tableau-server-20201-and-tableau-online) 設定站台角色數限制。

在網站上設定站台角色數限制的方式：

1. 前往網站「設定」頁面的「常規」索引標籤。
    - 如果您有單一站點，請在側邊巡覽面板上按一下「設定」和「常規」。
    - 如果您有多個站點，請選取要設定的站點，然後按一下「設定」和「常規」。
2. 在「管理使用者」底下，指定伺服器和網站管理員可以新增和移除使用者。
3. 在「限制使用者數」底下：選取「站台角色數限制」
4. 設定 Creator、Explorer 和 Viewer 的限制。
5. 按一下「儲存」

伺服器管理員可以在以下限制範圍內設定站台角色數限制：

- 站台角色數上限不能超過伺服器上已啟用的該類型授權數
- 站台角色數限制不能少於該網站已存在的該站台角色使用者數
- 如果為任一授權類型設定了限制，就必須為所有授權類型設定限制。
- 如果角色數限制留空，則會使用伺服器授權數限制。

## 達到站台角色數限制時

如果將使用者以 Explorer 身分新增到網站，他們將使用 Explorer 授權，除非該網站已達到為 Explorer 設定的角色數限制。發生這種情況時，可能會出現一些不同的情形：

- 如果較高層級有可用的授權，會將使用者以 Explorer 身分新增到網站，但是使用 Creator 授權。
- 如果沒有更高層級的授權可用，則會將使用者以未授權使用者身分新增到網站。

使用者耗用的授權如果與自己的站台角色不同（例如，Viewer 使用 Explorer 授權），站台角色限制可能受到影響。在這種情況下，管理員可以取消這些使用者的授權，然後更新站台角色配額。有關授權疑難排解的詳情，請參閱[授權疑難排解](https://help.tableau.com/current/server-linux/zh-tw/unlicensed.htm)。