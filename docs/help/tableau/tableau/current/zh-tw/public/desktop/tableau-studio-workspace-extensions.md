---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6fb242ac0409de27573951448ce42722fb0829b44e9155331f00cc26d38d8b45
title: 使用工作區擴充功能
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/public/desktop/tableau-studio-workspace-extensions.md
canonical_url: https://help.tableau.com/current/public/desktop/zh-tw/tableau-studio-workspace-extensions.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6ee0812cbf0d133ed21a7a467a6b03f35d30d323b4f34cfc56ff3f88c1028e42
description: 工作區擴充功能是在工作區層級而非個別工作簿中運作，可讓您透過新增側邊窗格應用程式來自訂 Tableau Studio。
---
[跳至主要內容](#main-content)

# 使用工作區擴充功能

工作區擴充功能是在工作區層級而非個別工作簿中運作，可讓您透過新增側邊窗格應用程式來自訂 Tableau Studio。

與適用於單一儀表板或工作表的工作區擴充功能與視覺效果擴充功能不同，工作區擴充功能讓您將外部工具連線至工作流程，並新增自訂製作功能。

## 新增工作區擴充功能

工作區擴充功能可以作為其他 Tableau 使用者以 Tableau 套件檔案共用的擴充功能集合或 DataApp 資源匯入，也可以單獨新增至您「My Tableau Repository」中的「Extensions」資料夾。

### 獨立的工作區擴充功能

1. 將擴充功能的 .trex 檔案下載到您的「My Tableau Repository」中的 Extensions 資料夾。
2. 在 Tableau Studio 中選取「擴充功能」，然後選取「新增工作區擴充功能」。
3. 巡覽至您的 Tableau Repository 資料夾，選取該擴充功能，然後按「開啟」。

擴充功能會載入您的工作區，且工具列上會出現一個圖示。

### 隨套件一併提供的工作區擴充功能

套件可讓您將 Web 內容與 DataApp 與擴充功能（比如工作區、視覺效果與儀表板擴充功能）直接封裝至 .tpkg 檔案中，以簡化共用。

1. 將封裝檔案下載到您的 Tableau Repository 資料夾中。
2. 在 Tableau Studio 中，選取「檔案」，然後選取 「匯入套件」。
3. 巡覽至您的 Tableau Repository 資料夾，選取該套件，然後按「開啟」。

套件會載入您的工作區，工具列中將顯示圖示。

## 管理工作區擴充功能

可以隨時刪除或停用工作區擴充功能。

1. 在 Tableau Studio 中，選取「擴充功能」，然後選取「管理工作區擴充功能」。
2. 在開啟的對話方塊中，找到工作區擴充功能。
3. 要停用擴充功能，請將「啟用」按鈕切換為關閉，然後按 「確定」。
4. 要刪除擴充功能，請選取擴充功能右側的垃圾桶圖示。
5. 在出現的確認對話方塊中，按「是」以確認刪除。

**附註**：從您的工作區移除擴充功能，不會刪除儲存在 Tableau Repository 中的 .trex 或 .tpgk 檔案。為了保持工作區井然有序，我們建議定期檢閱並清理此資料夾中的檔案。