---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5abe351ef973d70ce641c236dd76858fa9840801a8bf27aa5b9e255ea5c3411b
title: 多節點升級 ─ 在每個節點上執行設定
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server/server-upgrade-baseline-multinode-setup-add-nodes.md
canonical_url: https://help.tableau.com/current/server/zh-tw/server-upgrade-baseline-multinode-setup-add-nodes.htm
source_site: help.tableau.com
content_type: documentation
content_hash: dfa62c21958c82470edd02491cd3c280512effb426138a1dca8b6b957fa97140
description: Run Setup on each additional node during a multi-node Tableau Server upgrade.
---
[跳至主要內容](#main-content)

# 多節點升級 ─ 在每個節點上執行設定

## 執行安裝程式

在每個其他節點上，巡覽到您在其中複製了 Tableau Server 安裝程式的資料夾，然後像在初始節點上一樣執行安裝程式。此操作會將新版本的 Tableau Server 與現有的正在執行版本並排安裝在每個節點上。

在每個附加節點上完成安裝時，安裝程式的最後一頁會告知您尚未完成升級。確保_未_選取「自動啟動升級指令碼」，並按一下「確定」以關閉「安裝」視窗。您將在所有節點上安裝新版本之後執行升級指令碼。

繼續閱讀[多節點升級 ─ 執行升級指令碼](https://help.tableau.com/current/server/zh-tw/server-upgrade-baseline-multinode-run-script.htm)。