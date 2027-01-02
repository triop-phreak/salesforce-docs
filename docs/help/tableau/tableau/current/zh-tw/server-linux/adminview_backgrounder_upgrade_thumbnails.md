---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e1c2957754e387a2514c659bda9706621e2d3f4c6cabfdb49826ef2d452ace26
title: 升級縮圖工作
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server-linux/adminview_backgrounder_upgrade_thumbnails.md
canonical_url: https://help.tableau.com/current/server-linux/zh-tw/adminview_backgrounder_upgrade_thumbnails.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6970d8f35bbb9df91a78d214ea7b8693d9b0239e6ee99f7f8c49ea1877efe150
description: Understand the Upgrade Thumbnails backgrounder job that refreshes higher-resolution thumbnails after upgrade.
---
[跳至主要內容](#main-content)

# 升級縮圖工作

在 Tableau Server 2019.1 版本和更高版本中，工作簿和檢視使用更高解析度的縮圖。當您升級至 Tableau Server 版本 2019.1 或更高版本後，背景程式會執行加入佇列縮圖升級工作和升級縮圖工作，其會重新整理任何未編輯檢視或發佈自 Tableau 版本 2018.2 的檢視，並將這些檢視從低解析度縮圖影像（192 x192 像素）轉換為高解析度縮圖影像（300 x 300 像素），如下圖所示。

**附註：**從 Tableau Server 版本 2020.2 和更高版本開始，預設情況下將關閉「升級縮圖」工作。伺服器管理員可以使用 tabcmd 執行「升級縮圖」工作。有關詳情，請參閱 [upgradethumbnails](https://help.tableau.com/current/server-linux/zh-tw/tabcmd_cmd.htm#upgradethumbnails)。

![按國家/地區劃分的各種健康指標熱度圖。](/tableau/current/zh-tw/server-linux/zh-tw/Img/adminview_backgrounder_upgrade_thumnails.png)

當升級縮圖工作重新整理縮圖影像時，檢視的修改日期會變更為與縮圖更新日期相符。更新包含的檢視縮圖時，升級縮圖工作不會變更工作簿的修改日期。

根據您擁有的工作簿數量，升級縮圖工作執行可能需要幾分鐘到幾小時。您可能會注意到升級縮圖工作執行期間，背景程式節點的 CPU 使用量大於正常使用量。您可能也會注意到，在升級到 Tableau Server 2019.1 或更高版本之後，縮圖影像會以低解析度顯示長達一週，而升級縮圖工作會處理工作簿中使用的所有縮圖影像。我們建議您先等升級縮圖工作完成再備份 Tableau Server。

第一次執行升級縮圖工作後，其會按預定義的每週排程執行。升級縮圖工作會以最低優先權執行並在 background\_jobs 中每個工作簿建立一個工作以升級所有低解析度縮圖。升級縮圖工作執行時，將每週自動清理由 Tableau Desktop 版本2018.3 及更早版本發佈到 Tableau Server 的低解析度縮圖。

## 疑難排解

您可以在 [\[非擷取管理檢視背景工作\]](adminview_backgrnd_nonextract.htm) 檢查升級縮圖工作的狀態。升級縮圖工作可以顯示成功或錯誤狀態。

升級縮圖工作失敗，或其已完成但某些縮圖仍是低解析度。

如果您的認證錯誤，升級縮圖工作可能會顯示錯誤狀態。在這種情況下，工作簿縮圖顯示仍然模糊，解析度仍然很低（192 x192 像素）。更新您的認證，升級縮圖工作將在下次執行時更新工作簿縮圖。