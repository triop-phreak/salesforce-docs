---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0d0e07968faaec47d8090d16edc06bcf54bb25a5434e2d4cf986fe7677b54fc4
title: Tableau 檔案類型和資料夾
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/pro/desktop/environ_filesandfolders.md
canonical_url: https://help.tableau.com/current/pro/desktop/zh-tw/environ_filesandfolders.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 78ea351588211b4306d6ed012d5bead4b44c59b2dde36b9ff585b0c6bdbc6496
description: Understand Tableau file types-workbooks, extracts, and bookmarks-and change the repository location.
products:
  - Tableau Desktop
---
[跳至主要內容](#main-content)

# Tableau 檔案類型和資料夾

可以使用多種不同的 Tableau 專用檔案類型來儲存工作：工作簿、書簽、打包資料檔案、擷取和資料連線檔案。下面介紹每種檔案類型。若要瞭解相關詳細資料，請參閱[儲存工作](https://help.tableau.com/current/pro/desktop/zh-tw/save_savework.htm)。

- 工作簿 (.twb) – Tableau 工作簿檔案具有 .twb 檔案副檔名。工作簿中含有一個或多個工作表，以及零個或多個儀表板和故事。
- 書簽 (.tbm) – Tableau 書簽檔具有 .tbm 檔案副檔名。書簽包含單個工作表，是快速分享所做工作的簡便方式。有關詳情，請參閱[儲存書籤](https://help.tableau.com/current/pro/desktop/zh-tw/save_savework.htm#Bookmark)。
- 已封裝工作簿 (.twbx) – Tableau 已封裝工作簿具有 .twbx 檔案副檔名。已封裝工作簿是一個 zip 檔案，包含一個工作簿以及任何支援性本機檔資料和背景影像。這種格式最適合對工作進行打包以便與不能存取原始資料的其他人共用。有關詳情，請參閱[已封裝工作簿](https://help.tableau.com/current/pro/desktop/zh-tw/save_savework_packagedworkbooks.htm)。
- 擷取 (.hyper) – Tableau 擷取檔案的副檔名為 .hyper。擷取檔是部分或整個資料的一個本機複本，可用於在離線工作時與他人共用資料以及提高效能。有關詳情，請參閱[擷取資料](https://help.tableau.com/current/pro/desktop/zh-tw/extracting_data.htm)。
- 資料來源 (.tds) – Tableau 資料原始檔案具有 .tds 檔案副檔名。資料來源檔案是用於快速連線到您經常使用的原始資料的快捷方式。資料來源檔案不包含實際資料，而只包含連線到實際資料所必需的資訊以及您在實際資料基礎上進行的任何修改，例如變更預設屬性、建立計算欄位、新增組等。有關詳情，請參閱[儲存資料來源](https://help.tableau.com/current/pro/desktop/zh-tw/export_connection.htm)。
- 打包資料來源 (.tdsx) – Tableau 打包資料原始檔案具有 .tdsx 檔案副檔名。封裝式資料來源是一個 zip 檔案，包含上面描述的資料來源檔案 (.tds) 以及任何本機檔案資料，例如擷取檔案 (.tde)、文字檔案、Excel 檔案、Access 檔案和本機 Cube 檔案。可使用此格式建立一個檔案，以便與無法存取您電腦上本機存放區的原始資料的其他人分享。有關詳情，請參閱[儲存資料來源](https://help.tableau.com/current/pro/desktop/zh-tw/export_connection.htm)。

這些檔可儲存在 \[我的 Tableau 存放庫\] 目錄中的關聯資料夾中，該目錄是在安裝 Tableau 時在 \[我的檔案\] 資料夾中自動建立的。工作檔案也可儲存在其他位置，如桌面上或網路目錄中。

## 變更存放庫位置

如果不使用 \[我的檔案\] 資料夾中的預設位置，則可為 Tableau 存放庫指定一個新位置。例如，如果您需要將資料儲存在網路服務器上而不是儲存在本機電腦上，則可將 Tableau 指向遠端存放庫。

1. 選取 \[檔案\] \> \[存放庫位置\] 。
2. 在 \[選取存放庫\] 對話方塊中選取一個新資料夾以作為新的存放庫位置。
3. 重新啟動 Tableau 以使其使用新存放庫。

變更存放庫位置並不會移動包含在原始存放庫中的檔案。相反，Tableau 會建立您可以在其中存儲檔案的新存放庫。