---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 32433a9e77d545f7f13e3d76ab9b7e291995b01342bb55f26fbd3c824be78248
title: 多節點升級 ─ 在每個節點上執行設定
collection: tableau
version: next
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/next/zh-tw/server/server-upgrade-baseline-multinode-setup-add-nodes.md
canonical_url: https://help.tableau.com/v0.0/server/zh-tw/server-upgrade-baseline-multinode-setup-add-nodes.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9a3b32baecff8a00b497fd2e0e990cef83d4af5c96bc52d6dceeface1bb26f98
description: Run Setup on each additional node during a multi-node Tableau Server upgrade.
---
[跳至主要內容](#main-content)

# 多節點升級 ─ 在每個節點上執行設定

## 執行安裝程式

在每個其他節點上，巡覽到您在其中複製了 Tableau Server 安裝程式的資料夾，然後像在初始節點上一樣執行安裝程式。此操作會將新版本的 Tableau Server 與現有的正在執行版本並排安裝在每個節點上。

在每個附加節點上完成安裝時，安裝程式的最後一頁會告知您尚未完成升級。確保_未_選取「自動啟動升級指令碼」，並按一下「確定」以關閉「安裝」視窗。您將在所有節點上安裝新版本之後執行升級指令碼。

繼續閱讀[多節點升級 ─ 執行升級指令碼](https://help.tableau.com/v0.0/server/zh-tw/server-upgrade-baseline-multinode-run-script.htm)。