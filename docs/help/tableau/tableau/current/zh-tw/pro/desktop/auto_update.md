---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 43e9a69818e3a526b6682560e4d31c23945d4e9dcf0833c803b523dd96fb4dfc
title: 開啟或關閉產品更新
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/pro/desktop/auto_update.md
canonical_url: https://help.tableau.com/current/pro/desktop/zh-tw/auto_update.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8d8c14add2d35925c88262f903329933f17d6dbaaf28f4cf0fb49d0ccd060950
description: Turn Tableau Desktop product updates off or on, or control maintenance updates as an administrator.
products:
  - Tableau Desktop
---
[跳至主要內容](#main-content)

# 開啟或關閉產品更新

為了確保您始終具有最新功能和安全解決方法並更正問題，Tableau Desktop 納入了產品更新功能。啟動 Tableau Desktop 時，產品更新會提示您下載更新的 Tableau Desktop 維護版本（如果存在）。更新將立即下載並在您結束 Tableau 時安裝。

您也可以選取推遲或跳過更新。如果這樣做，您可以始終透過選取 \[說明\] \> \[檢查產品更新\] 來隨時檢查產品更新。

有關如何開啟或關閉產品更新的詳情，請參閱 Tableau Desktop 和 Tableau Prep 部署指南中的[控制產品更新](https://help.tableau.com/current/desktopdeploy/zh-tw/desktop_deploy_product_updates_admin.htm)文章。

注意以下各項：

- 產品更新安裝程式會下載到 Downloads/TableauAutoUpdate 資料夾中。如果 Downloads 資料夾不存在，則此安裝程式會下載到 TEMP/TableauAutoUpdate 資料夾中。
- 如果您的 \[產品維護\] 已過期，則不會在您的電腦上下載和安裝更新。有關詳情，請參閱[續訂 Tableau 授權](https://www.tableau.com/zh-tw/support/product-renewal-faqs)。
- 可能不會提示您進行產品更新。之所以可能是這樣，有很多原因。有關詳情，請參閱 Tableau Desktop 和 Tableau Prep 部署指南中 [Tableau Desktop 安裝疑難排解](https://help.tableau.com/current/desktopdeploy/zh-tw/desktop_deploy_troubleshoot.htm)文章的**「維護更新疑難排解」**部分。

## 關閉產品更新

預設情況下，產品更新處於開啟狀態。您可以從 \[說明\] 功能表中或在 Windows 上執行安裝程式來關閉產品更新。

### 使用 \[說明\] 功能表

選取 \[說明\] \> \[設定和性能\] \> \[啟用自動產品更新\] ，並清除核取方塊。

### 執行安裝程式（僅限 Windows）

若要在 Windows 上關閉產品更新，請執行 Tableau Desktop 安裝程式，然後按一下 \[自訂\] 。在 \[自訂安裝\] 對話方塊中，

1. 清除 \[檢查 Tableau 產品更新\] 核取方塊。
2. 按一下 \[安裝\]。

若要重新開啟產品更新，請執行此安裝程式，然後按一下 \[自訂\] 並選中相應的核取方塊。

## 管理員將控制產品更新

作為管理員，您可以為使用者開啟或關閉產品更新。您也可以確定使用者將更新到的 Tableau Desktop 版本。您可以確保使用者更新到您選取的版本，而不是讓使用者更新到他們選取的版本（或者選取不更新）。有關詳情，請參閱 Tableau Desktop 和 Tableau Pre 部署指南中的[控制產品更新](https://help.tableau.com/current/desktopdeploy/zh-tw/desktop_deploy_product_updates_admin.htm)文章。