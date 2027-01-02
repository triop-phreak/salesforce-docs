---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: dd0d72c36b01d792bc22e62df1cd997a9e55816661624f3579b34911cbaff30c
title: 維護分散式環境
collection: tableau
version: next
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/next/zh-tw/server/distrib_maint.md
canonical_url: https://help.tableau.com/v0.0/server/zh-tw/distrib_maint.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9288ab735de2549f3e17166211b0efb0434b73b087e86a5f5ca6f1e18fbfb5d4
description: Maintain a distributed Tableau Server environment from the initial node or TSM.
---
[跳至主要內容](#main-content)

# 維護分散式環境

為分散式安裝設定初始節點以及一個或多個其他節點後，您可以使用 TSM CLI 從初始節點中執行所有後續設定和更新，或者使用瀏覽器和 TSM Web 介面從任何電腦中執行。

當您安裝附加節點時，會透過電腦名稱來新增這些節點。如果節點的電腦名稱變更，您將需要移除並重新安裝節點。有關移除節點的詳情，請參閱[移除節點](https://help.tableau.com/v0.0/server/zh-tw/distrib_worker_remove.htm)。

您可以在 \[TSM 狀態\] 頁面上監視 Tableau Server 叢集的狀態。有關詳情，請參閱[檢視伺服器處理序狀態](https://help.tableau.com/v0.0/server/zh-tw/service_viewstatus.htm)。

維護分散式環境可能需要執行的其他動作包括：

## 此區段的其他文章