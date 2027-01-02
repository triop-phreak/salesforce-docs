---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 67f7c08a44ef3d36e7f24beab1115c77ec3645abc3525d53bb44abcf05151114
title: 移轉計劃：計劃選項
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server-linux/cmt-plan_options.md
canonical_url: https://help.tableau.com/current/server-linux/zh-tw/cmt-plan_options.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c2fb0f5d113cb2ac575521334a60d03f3597a5236bc85d80f351c99c3ad700bd
description: Configure Content Migration Tool plan options like extract refresh and version control.
products:
  - Tableau Advanced Management
---
[跳至主要內容](#main-content)

# 移轉計劃：計劃選項

在 Tableau Content Migration Tool 中建立移轉計劃的最後一步是設定計劃選項。

## 步驟 1：設定選項

![包括重新做English擷取、錯誤處理和自動計劃建立的計劃選項的設定](/tableau/current/zh-tw/server-linux/zh-tw/Img/cmt-plan-options02.png)

Plan Name 是計劃的名稱，會顯示在 Content Migration Tool 中。建議使用方便使用者記憶的名稱做為計劃名稱。

以下是可用選項：

- Refresh Extracts After Migration：選取此選項後，如果 Content Migration Tool 在移轉過程中偵測到任何資料修改，就會在移轉後立即重新整理資料擷取。按一下 Filter 連結排除特定擷取。有關更多資訊，請參閱下面的[排除擷取重新整理](#exclude-extract-refreshes)。
- Automatically create Extract Refresh Schedules that do not Exist：自動建立不存在的目的地擷取排程。如未核取，則系統不會複製目的地伺服器上不存在的來源排程。
- Continue Migration if Workbook or Data Source Fails：如果核取此選項，移轉工作簿或資料來源時發生的錯誤就不會導致移轉工作停止。系統將記錄錯誤並繼續移轉工作。版本控制期間發生的錯誤一律會停止移轉工作。
- 如果權限或擁有權對應失敗則繼續移轉：如果選中，則複製權限或擁有權時發生錯誤不會導致移轉停止。系統將記錄錯誤並繼續移轉工作。

### 排除擷取重新整理

按一下「篩選條件」旁邊的「移轉後重新整理擷取」即可選擇不會自動重新整理工作簿或已發佈的資料來源。使用箭頭按鈕選取要排除的項目，然後按一下OK。

![用於封存工作簿和已發佈資料來源以及將其封存到位置的版本控制。](/tableau/current/zh-tw/server-linux/zh-tw/Img/cmt-plan-options-exclude-extract-refresh.png)

## 步驟 2：版本控制

目的地網站中的現有工作簿可能遭移轉的工作簿取代時，這些選項可讓您避免遺失這些現有工作簿。

![用於封存工作簿和已發佈資料來源以及將其封存到位置的版本控制。](/tableau/current/zh-tw/server-linux/zh-tw/Img/cmt-plan-options-version-control.png)

選取 Enable 保存內容之前的版本。您可以選擇封存工作簿和/或發佈的資料來源。啟用版本控制後，就必須從 Archive To 功能表中選取一個專案，功能表中會列出目的地站台中的所有專案。建議單獨建立一個封存專案，以專門儲存已建立版本內容。按一下重新整理按鈕顯示站台中已新增或修改的所有專案。

## 步驟 3：儲存計劃

選取計劃選項後，按一下 Save Plan 儲存您的計劃供將來使用。您的計劃將儲存在本機的 `Documents\Tableau Content Migration Tool Plans` 資料夾中。

## 步驟 3：繼續執行下一步

準備就緒後，按一下 Verify & Run 結束計劃階段，並準備執行您的計劃。

## 誰可以執行此動作

具有 Explorer 角色或更高等級角色的 Tableau 站台使用者。若要移轉內容，您必須在來源站台上擁有工作簿的**檢視**和**下載/儲存複本**功能，並在目標站台上擁有目標專案的**檢視**和**發佈**功能。有關詳情，請參閱[權限](https://help.tableau.com/current/server-linux/zh-tw/permissions.htm)。