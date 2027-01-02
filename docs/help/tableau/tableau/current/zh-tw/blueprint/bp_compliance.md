---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4ad2926682427f50b1153ea0ba4d0231a9bdede55fe5cb45b96df342784b69c0
title: 合規性
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/blueprint/bp_compliance.md
canonical_url: https://help.tableau.com/current/blueprint/zh-tw/bp_compliance.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 32c104dd5418a3d36809a9ad2de17bc1e7020e8ff3cdb1f09a36bab20659cf3c
description: Blueprint guidance on defining and auditing compliance with internal policies and external regulations.
---
[跳至主要內容](#main-content)

# 合規性

> [!TIP]
> 
> 此內容是 Tableau Blueprint 的一部分，這是一個成熟度架構，可讓您放大並改進組織使用資料推動影響的方式。請使用我們的[評估](https://www.tableau.com/zh-tw/learn/webinars/tableaus-blueprint-self-assessment)開啟您的旅程。

合規性是衡量使用者如何遵循公司內部政策和程序以及適用外部法規的指標。下列是一些已定義或可能已存在的政策範例：

1. 使用者名稱和密碼是使用服務帳戶還是使用個人帳戶？（每週）
2. 嵌入式密碼是否提升資料存取權限？（每週）
3. 在 Tableau 資料來源或儀表板層級實作列層級安全性時，是否對使用者權限採取適當的措施？例如哪些人可以和不可以編輯/下載？能否將 RLS 推送到資料庫層級？
4. 是否有遵循視覺樣式？(色彩、品牌、視覺效果類型等)