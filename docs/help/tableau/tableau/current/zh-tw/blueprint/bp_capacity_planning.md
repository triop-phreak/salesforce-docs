---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5c1074266f728d4206057b7eac64c3257b2d0f89ff4a8bb6cc8ca7a1dc85ccbf
title: 容量規劃
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/blueprint/bp_capacity_planning.md
canonical_url: https://help.tableau.com/current/blueprint/zh-tw/bp_capacity_planning.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 990a74b7875ef1fe47e80a55ca272f0eb4a0d52602c0dec6936a8c981e0f78e4
description: Blueprint guidance on capacity planning to sustain Tableau Server performance as workloads grow.
---
[跳至主要內容](#main-content)

# 容量規劃

> [!TIP]
> 
> 此內容是 Tableau Blueprint 的一部分，這是一個成熟度架構，可讓您放大並改進組織使用資料推動影響的方式。請使用我們的[評估](https://www.tableau.com/zh-tw/learn/webinars/tableaus-blueprint-self-assessment)開啟您的旅程。

注意：此主題僅適用於 Tableau Server。

為了確保最佳 Tableau Server 效能和足夠的能力來處理增加的工作負載，您必須對於成長規劃。透過容量規劃，您可以透過確實維持足夠的預留空間並減少資源爭用和共享資源衝突的可能性，在組織中更充分使用分析和快速採用來擴展基礎架構。效能資料、使用者上線計畫和負載測試結果是用來決定未來的伺服器大小和容量規劃。

可能影響容量規劃的因素：

- 引起全公司注意的一組新發佈資料來源以及儀表板。
- 愈來愈多的分析技能和使用在公司的日常運作中已經根深蒂固。
- 該平台中發佈的新功能可以整體提升使用者互動性。
- 支援這些儀表板的完整資料策略持續變更，無論是在數量、複雜性、資料庫技術變更、使用者安全性方面等等。

若要完成下表，您應該從 [Tableau Blueprint Planner](https://mkt.tableau.com/TableauBlueprintPlanner_zh-TW.xlsx) 的 [Tableau 使用者](https://help.tableau.com/current/blueprint/zh-tw/bp_users.htm)索引標籤中彙總使用者人數。

<table class="table--plain"><thead><tr><th><p>&nbsp;</p></th><th><p>第 1 年*</p></th><th><p>第 2 年</p></th><th><p>第 3 年</p></th></tr></thead><tbody><tr><td><p>使用者人數總計</p></td><td><p>&nbsp;</p></td><td><p>&nbsp;</p></td><td><p>&nbsp;</p></td></tr><tr><td><p>節點</p></td><td><p>&nbsp;</p></td><td><p>&nbsp;</p></td><td><p>&nbsp;</p></td></tr><tr><td><p>核心總計</p></td><td><p>&nbsp;</p></td><td><p>&nbsp;</p></td><td><p>&nbsp;</p></td></tr></tbody></table>

注意：根據使用者人數和上線率，您可以考慮 6 個月、每季或每月一次的間隔。