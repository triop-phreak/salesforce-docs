---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b7aaa69e25511d1cedb0f0d922f201f13b950ad1b6d8a0b5db0624a4b905a53b
title: 啟用執行身分服務帳戶以充當作業系統
collection: tableau
version: next
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/next/zh-tw/server/runas_os.md
canonical_url: https://help.tableau.com/v0.0/server/zh-tw/runas_os.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 524f33dcdaa3d1386c6644bdae48609ac443e50f7d6d1bb71aa10a493ec6bf06
description: Enable the Run As service account to act as the operating system for Kerberos delegation.
---
[跳至主要內容](#main-content)

# 啟用執行身分服務帳戶以充當作業系統

要將 Kerberos 委派與 Tableau Server 一起使用，您必須將執行身分服務帳戶設定為在每個 Tableau Server 節點上充當作業系統。

1. 在執行 Tableau Server 的電腦上，選取 \[開始\] > \[控制台\] > \[管理工具\] > \[本機安全性原則\] 。
2. 在 \[本機安全設定\] 視窗中，展開 \[本機原則\] ，按一下 \[使用者權限指派\] ，然後以右鍵按一下 \[以作業系統方式執行\] 並選取 \[屬性\] 。
    
    ![「本機安全性原則」視窗顯示「使用者權限指派」設定，並突出顯示「作為作業系統的一部分」設定。](/tableau/next/zh-tw/server/zh-tw/Img/runas_os.png)
3. 在 \[以作業系統方式執行 - 屬性\] 視窗中，按一下 \[新增使用者或群組\] 。
4. 鍵入 Tableau Server 執行身分服務帳戶的 `<domain>\<username>`（例如：`MYCOMPANY\tableau_server`），然後按一下 \[檢查名稱\] 。
5. 當帳戶解析正確時，會帶有底線。按一下 \[OK\] （確定）。
6. 按一下 \[確定\] 關閉 \[本機安全性原則\] 視窗。