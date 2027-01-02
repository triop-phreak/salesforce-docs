---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 44010c51d010f1069308a5dfde39668e5de3d86532ac3d4d18fde782b4701e21
title: 零停機授權
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server-linux/license_zero_downtime.md
canonical_url: https://help.tableau.com/current/server-linux/zh-tw/license_zero_downtime.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e57bf47ddf5199f30a30eedacee6aae093d1deac4030b84f68071e70a9024452
description: Apply most Tableau Server licensing changes without restarting using zero downtime licensing.
---
[跳至主要內容](#main-content)

# 零停機授權

透過已在 Tableau Server 版本 2021.1 中引入的零停機授權，可以將大多數授權變更套用於 Tableau Server，而無需在授權結束日期、容量或安裝的功能發生變更時重新啟動。

## 何時應重新啟動 Tableau Server？

套用不需要重新啟動的授權更新時，Tableau Server 會顯示以下訊息：正在整個伺服器上套用更新的授權詳細資訊。但是，在套用授權更新時，在某些情況下需要重新啟動 Tableau Server。例如，若要啟用或停用會減少功能或變更已允許資料來源連線的產品金鑰，則需要在進行變更後重新啟動 Tableau Server。需要重新啟動時，Tableau Server 會顯示以下訊息：重新啟動伺服器，以套用更新的授權詳細資訊。下表列出了變更授權要求重新啟動 Tableau Server 的時間。

<table style="width: 100%;" class="simple-table"><colgroup><col><col></colgroup><tbody><tr><th>授權變更</th><th>是否需要重新啟動？</th></tr><tr><td>延長授權期限</td><td>否</td></tr><tr><td>新增或減少使用者授權容量</td><td>否</td></tr><tr><td>新增核心授權容量</td><td>否</td></tr><tr><td>減少核心授權容量</td><td>是</td></tr><tr><td>新增 <span class="mc-variable Variables.DM_sku variable">資料管理</span> 或 <span class="mc-variable Variables.ITM_name variable">Advanced Management</span> 授權</td><td>否</td></tr><tr><td>移除 <span class="mc-variable Variables.DM_sku variable">資料管理</span> 或 <span class="mc-variable Variables.ITM_name variable">Advanced Management</span> 授權</td><td>是</td></tr><tr><td>變更已允許資料來源</td><td>是</td></tr><tr><td>過期的產品金鑰</td><td>是</td></tr></tbody></table>