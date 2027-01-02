---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d8676e91792e04eecfefda8e2df8508f861a8f3146bf062c2c5f4cc4b48bd1fa
title: 升級後的清理
collection: tableau
version: next
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/next/zh-tw/server/server-upgrade-baseline-post-ug-cleanup.md
canonical_url: https://help.tableau.com/v0.0/server/zh-tw/server-upgrade-baseline-post-ug-cleanup.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6b03491d0d78118eba891eec841c79b3e3dcab376be1120ec12f97df1a61552b
description: Uninstall the previous Tableau Server version after a successful upgrade.
---
[跳至主要內容](#main-content)

# 升級後的清理

如 [Tableau Server 升級的運作方式](https://help.tableau.com/v0.0/server/zh-tw/server-upgrade-how-upgrade-works.htm)所討論的，Tableau Server 升級程序會將新版本與您現有的版本並行安裝。升級已完成並經過驗證後，您可以移除舊版的 Tableau Server 以釋出磁碟空間。這是可選步驟。

## 解除安裝先前的版本

解除安裝 Tableau Server 的某個版本：

1. 開啟控制台，按一下「卸載程式」，並找到要卸載的版本。
    
    確保選取要卸載的正確版本：
    
    - 卸載以前版本的 Tableau Server 不會影響正在執行的版本，而只會從這些以前的版本中移除不必要的檔案。
    - **請勿**解除安裝目前正在執行的版本。解除安裝正在執行的目前 Tableau Server 版本會停止伺服器並移除特定於伺服器的檔案和資料夾，但會留下某些元素。解除安裝不會建立存放庫資料備份。
2. 在選取了 Tableau Server 版本的情況下，按一下「卸載」。

## 從 `\packages` 目錄中刪除 'Tableau Server' 資料夾

升級之後，您將在 \\packages 資料夾中看到多個版本的 Tableau Server 資料夾。順利完成升級後，您可以刪除與升級前舊版本相關的資料夾。您可以透過資料夾目錄名稱中的版本代碼來識別舊版本。例如 `scripts.<version_code>`。如需有關版本代碼的詳情，請參閱[檢視伺服器版本](https://help.tableau.com/v0.0/server/zh-tw/version_server_view.htm)。