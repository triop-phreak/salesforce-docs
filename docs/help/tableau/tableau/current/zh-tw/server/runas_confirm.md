---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 18c140bc045e2d3b521ea661ea8de78a63fa348ba7ec3e3bd01635cd8028751b
title: 所需的執行身分服務帳戶設定
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server/runas_confirm.md
canonical_url: https://help.tableau.com/current/server/zh-tw/runas_confirm.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 093d170bba54cf0eeb143637ab291e12fd867a02573dbae99b1dbcf888b513b2
description: Understand the required settings and permissions for the Run As service account.
---
[跳至主要內容](#main-content)

# 所需的執行身分服務帳戶設定

執行身分服務帳戶需要允許其修改檔和註冊表設定的使用權限。此外，因為執行身分服務帳戶用作 Tableau Server 應用程式管理器服務 (tabsvc) 的安全上下文，因此還必須為帳戶提供作為服務登入的使用權限。

在 Tableau Server 設定中更新執行身分服務帳戶時會自動設定這些使用權限，如[變更執行身分服務帳戶](https://help.tableau.com/current/server/zh-tw/runas_acct.htm)主題所述。

如果已變更了執行身分服務帳戶，則我們建議為以前的帳戶撤銷權限。請參閱[撤銷執行身分服務帳戶權限](https://help.tableau.com/current/server/zh-tw/runas_change.htm)。

用來執行身分服務帳戶的帳戶，不應該是本機管理員或網域管理員帳戶的成員。反而建議使用非管理員的網域使用者帳戶作為執行身分服務帳戶。使用非屬於這些管理員群組的網域帳戶是一種很好的安全做法，有助於避免存取某些資料來源和文件夾。有關建立執行身分服務帳戶時最佳做法的詳情，請參閱[建立執行身分服務帳戶](https://help.tableau.com/current/server/zh-tw/runas_acct.htm#best)。

如果您最近變更了執行身分服務帳戶或者收到使用權限錯誤，請使用本部分來確認 Tableau Server 滿足此處詳述的使用權限要求。如果您執行的是分散式安裝，則所有執行身分服務帳戶使用權限設定在所有節點中都必須相同。

**附註：** 不要隱藏 Tableau Server 安裝程式建立的檔。

## 此區段的其他文章