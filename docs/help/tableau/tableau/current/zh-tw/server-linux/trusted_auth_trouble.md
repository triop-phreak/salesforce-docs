---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3a39b7d2877cb3e6d6b1e48b1101f18c123bed72718eef9f6fd90b2da24e79e0
title: 受信任的驗證疑難排解
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server-linux/trusted_auth_trouble.md
canonical_url: https://help.tableau.com/current/server-linux/zh-tw/trusted_auth_trouble.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 969ab70c9acc66d1748f7c50d1ffff103299573dd0ae0ff18016defa80e530a5
description: Troubleshoot common trusted authentication issues.
---
[跳至主要內容](#main-content)

# 受信任的驗證疑難排解

本部分包括您在設定受信任的驗證時可能會遇到的一些常見問題和錯誤。

受信任驗證錯誤的常見原因為 Proxy 伺服器或負載平衡器設定錯誤。若 Tableau Server 在反向 Proxy 伺服器或負載平衡器後面執行，請參閱[將 Tableau Server 設定為使用反向 Proxy 伺服器和/或負載平衡器](https://help.tableau.com/current/server-linux/zh-tw/proxy.htm#Configur)和[新增負載平衡器](https://help.tableau.com/current/server-linux/zh-tw/distrib_lb.htm)。

受信任的驗證資訊寫入 `/var/opt/tableau/tableau_server/data/tabsvc/logs/vizqlserver/vizql-*.log`。

若要將記錄層級從 `info` 更新為 `debug`，請執行下列命令：

tsm configuration set -k vizqlserver.trustedticket.log\_level -v debug
tsm pending-changes apply

若要測試受信任的驗證部署，請參閱[測試受信任的驗證](https://help.tableau.com/current/server-linux/zh-tw/trusted_auth_testing.htm)。

### 另請參閱

有關特定錯誤的更多疑難排解資訊，請參閱可從下方**本節中的其他文章**中存取的以下主題：

透過 Web 伺服器請求票證

- 從 Tableau Server 返回了票證值 -1
- HTTP 401 – 未授權
- HTTP 404 – 未找到檔案
- 無效使用者（SharePoint 或 C#）

**Viewer 兌換票證**

- 嘗試從錯誤的 IP 位址兌換票證
- Cookie 限制錯誤

在多個內嵌檢視之間巡覽

- 與伺服器通訊時出錯 (403)

## 此區段的其他文章