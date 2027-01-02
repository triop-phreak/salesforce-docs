---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 24af6cf37cd7779243ef8c5ccb1b775584920086fd97a0a3e5d075fc556568d6
title: 關於資料原則
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server-linux/ipa_vconn_about_data_policy.md
canonical_url: https://help.tableau.com/current/server-linux/zh-tw/ipa_vconn_about_data_policy.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5ab19f97980254decd0a6887a7bfd4976fda545cebae5a0baa49ee1face9ae9d
description: Quick help on data policies that apply row-level security in a virtual connection.
products:
  - Tableau Data Management
---
[跳至主要內容](#main-content)

# 關於資料原則

想要將列層次安全性套用至連線中的一或多個表時，請使用資料原則。資料原則適用於即時連線和擷取連線。

資料原則有三個要件：

![資料原則的三個元件範例](/tableau/current/zh-tw/server-linux/zh-tw/Img/ipa_vconns_policy_components.png)

1. 其適用的資料表，稱為原則資料表。這些是經過篩選的資料表。
2. 映射欄用來定義資料表之間（例如，權利和事實表之間）的關係，以及資料表欄和原則欄之間關係。原則欄為用於篩選資料的欄。
3. 原則條件是查詢時間內用來評估每一列的運算式。當為 TRUE 時，列會顯示在查詢中。

要開始，請按一下 ![建立新原則按鈕](/tableau/current/zh-tw/server-linux/zh-tw/Img/ipa_Create_New_Policy_btn.png)。

[閱讀完整主題](https://help.tableau.com/current/server-linux/zh-tw/dm_vconn_create_rlspolicy.htm)

## 相關任務

[關於虛擬連線編輯器](https://help.tableau.com/current/server-linux/zh-tw/ipa_vconn_about_editor.htm)

[新增資料表到連線](https://help.tableau.com/current/server-linux/zh-tw/ipa_vconn_add_tables.htm)

[建立和測試資料原則](https://help.tableau.com/current/server-linux/zh-tw/ipa_vconn_create_data_policy.htm)

沒找到需要的嗎？

上網查看[所有 Tableau 說明](https://www.tableau.com/zh-tw/support/help)