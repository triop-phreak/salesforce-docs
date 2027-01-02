---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3ebf474ba9d9eb3b5048bd410d2b7fdb14c4e842b8a1bcce2be8e1a3ac8ca77c
title: 移轉計劃：來源專案
collection: tableau
version: next
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/next/zh-tw/server-linux/cmt-plan_source_projects.md
canonical_url: https://help.tableau.com/v0.0/server-linux/zh-tw/cmt-plan_source_projects.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d33de266f9ae28d64ba59c581db2b73597ad98a359edcf83f38f4d2f600b4954
description: Select source projects that determine which content is available to migrate in a plan.
products:
  - Tableau Advanced Management
---
[跳至主要內容](#main-content)

# 移轉計劃：來源專案

在 Tableau Content Migration Tool 中建立移轉計劃的下一個步驟是選取來源專案。來源專案是指要從中移轉工作簿及發行資料來源的專案。您選擇的專案會影響移轉計劃下一個步驟中可移轉的工作簿。

## 步驟 1：選取來源專案

選取來源專案時有兩個選項， All Projects 和 Specific Projects：

![用於透過重新整理選項選取要遷移的所有專案的介面。](/tableau/next/zh-tw/server-linux/zh-tw/Img/cmt-plan-source-proj-select-all.png)

All Projects 選項會選取您在伺服器步驟中指定之來源網站中的所有專案。Specific Projects 選項可讓您從來源網站選取特定專案。

**附註：**來源專案必須包含工作簿或資料來源。Content Migration Tool不會移轉空白專案。

![專案選取介面，包含用於選取具體專案進行遷移的選項。](/tableau/next/zh-tw/server-linux/zh-tw/Img/cmt-plan-source-proj-select-specific.png)

您可以個別選取每個專案，或使用 Select All 按鈕，然後清除您不想包含的專案選取。如果在執行此步驟時於來源網站上進行任何變更，則可以使用 Refresh 按鈕來更新專案清單。

![標有「重新整理」的按鈕。](/tableau/next/zh-tw/server-linux/zh-tw/Img/cmt-plan-source-proj-refresh.png)

## 步驟 2：選取專案選項

選擇來源專案後，選取要套用到目標位置的專案選項。除了從來源位置複製專案權限和所有權之外，還可以選擇建利尚未存在的專案。要根據使用者對應指派新的內容所有權，請選取「套用使用者對應」。

![用於遷移專案中的專案建立和使用者對應應用程式的選項功能表。](/tableau/next/zh-tw/server-linux/zh-tw/Img/cmt-plan-source-proj-options.png)

- 建立目標專案：自動建立目標位置不存在的專案。Content Migration Tool如果來源專案為空或未選取工作簿跟資料來源，則不會建立目標專案。預設情況下，嘗試移轉到不存在的專案將導致移轉失敗。
- 複製專案權限：盡可能複製來源專案權限。
- 複製專案所有者：從來源位置複製專案所有權設定以指派專案所有者。
- 套用使用者對應：套用使用者對應以便指派目的位置的內容所有權。如果目的專案已存在，則不會應用內容所有權。有關詳情，請參閱[移轉計劃：權限和擁有權](https://help.tableau.com/v0.0/server-linux/zh-tw/cmt-plan_users.htm)。

## 步驟 3：繼續執行下一步

選取來源專案後，按一下 Next 以繼續進行規劃階段的[移轉排程：工作簿](https://help.tableau.com/v0.0/server-linux/zh-tw/cmt-plan_workbooks.htm)部分。若要在同一 Tableau 站點上的兩個專案之間移轉工作簿，則需要在下一部分中選擇目的地專案。

## 誰可以執行此動作

具有 Explorer 角色或更高等級角色的 Tableau 站台使用者。若要移轉內容，您必須在來源站台上擁有工作簿的**檢視**和**下載/儲存複本**功能，並在目標站台上擁有目標專案的**檢視**和**發佈**功能。有關詳情，請參閱[權限](https://help.tableau.com/v0.0/server-linux/zh-tw/permissions.htm)。