---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: eeb10a75912ad659fa293e4a248fa00c8f04aafa8cf551034eb1611045fe1a57
title: 以使用者身分使用預覽測試資料列層級安全性
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server-linux/dm_vconn_test_preview.md
canonical_url: https://help.tableau.com/current/server-linux/zh-tw/dm_vconn_test_preview.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a93dff5bf5aefcae2425cfb61eab1c54926ff3610a03974edc3be577b7d43d5d
description: Test a virtual connection data policy using Preview as user to verify row-level security.
products:
  - Tableau Data Management
---
[跳至主要內容](#main-content)

# 以使用者身分使用預覽測試資料列層級安全性

使用以使用者身分預覽來測試您的資料原則。您可以查看使用者可看到的資料，並確保資料列層級安全性按預期工作。當資料原則阻止您查看資料表中的列時（例如，若只有銷售人員可以查看列，而您不是銷售人員），這會有所幫助。

要在套用資料原則時預覽資料：

1. 選取資料表。
2. 在「資料表詳細資訊」區段中，選取「已套用原則」核取方塊。
3. 按一下以使用者身分預覽，選取群組（可選）和使用者。
4. 驗證原則是否在資料表詳細資訊中顯示該使用者的正確資料。
5. 根據需要對其他使用者重複此動作。

> [!TIP]
> 
> **提示：**在資料表詳細資訊中，按一下 ![顯示資料原則欄中值範圍的窗格圖示。](/tableau/current/zh-tw/server-linux/zh-tw/Img/ipa_Panes_show_16px_medium.png) 以顯示欄的值範圍，包括顯示哪些值以及資料原則篩選掉哪些值。選取一個或兩個欄，這些欄應可準確指示原則正在正確地篩選資料。

## 誰可以執行此動作

要測試虛擬連線，您必須

- 具有虛擬連線連線到的資料庫的認證，以及
- 為伺服器或站點管理員，或 Creator。

## 後續步驟

測試資料原則後，當您準備好與他人共用虛擬連線時，請參閱[發佈虛擬連線並設定權限](https://help.tableau.com/current/server-linux/zh-tw/dm_vconn_publish_save.htm)。