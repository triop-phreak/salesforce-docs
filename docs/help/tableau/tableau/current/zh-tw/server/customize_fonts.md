---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b5ca68208104def3b7f1c32c7d7d25ab9d7929376c9ed9a6dc7760c8a9586cfe
title: 在 Tableau Server 中使用自訂字型
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server/customize_fonts.md
canonical_url: https://help.tableau.com/current/server/zh-tw/customize_fonts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: bbb69de940e306690dcd2e0acbb780379c0b7ca2a2d7ae64122ae00e2f557e4c
description: Use custom fonts by installing them on the machine that is running Tableau Server and on any clients that connect to Tableau Server.
---
[跳至主要內容](#main-content)

# 在 Tableau Server 中使用自訂字型

您可以將自訂字型與 Tableau Server 搭配使用。當您執行此操作時，保證使用者具有預期體驗的最安全方式就是要牢記以下事項：

\-- 需要在將執行 Tableau Server 的電腦上安裝這些字型。在 Windows 伺服器中為所有使用者安裝字型（選取「為所有使用者安裝」）。安裝自行後，重新啟動 Tableau Server 以使用新字型。
- 需要在將連線到 Tableau Server 的任何用戶端電腦上安裝這些字型。您需要在本機安裝字型以便您的瀏覽器正確顯示它們。
- 作為最佳做法，請使用「Web 安全」字型，預設情況下，所有主要瀏覽器上都安裝了這些字型。這樣，更有可能會在用戶端電腦上正確顯示字型。
- 不同瀏覽器會以不同方式呈現相同字型，所以即使為用戶端瀏覽器安裝了自訂字型，在不同瀏覽器中檢視時，該字型看起來也可能有所不同。對於要使用特定間距達到預期效果的注釋或標題，這種情況尤其明顯。

**附註：**有關在 Windows 中安裝字型的詳細資料，請參閱 [Microsoft 知識庫](https://support.microsoft.com/zh-tw/kb/314960)。