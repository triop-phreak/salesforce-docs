---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: eaffe0ecb5ffc1f298b5355c218bc82660a1336b4d48565332563a2c366f54cf
title: 移轉計劃：移轉指令碼
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server-linux/cmt-plan_scripts.md
canonical_url: https://help.tableau.com/current/server-linux/zh-tw/cmt-plan_scripts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6e1ea6ac04f4b892bffe4960faf736bc7c49b9980d47757dcccc9deacc4868ac
description: Add pre- and post-migration scripts to a Content Migration Tool plan.
products:
  - Tableau Advanced Management
---
[跳至主要內容](#main-content)

# 移轉計劃：移轉指令碼

在 Tableau Content Migration Tool 中建立移轉計劃的下一個步驟是建立您要在移轉之前或之後與計劃一起執行的任何指令碼。

## 步驟 1：移轉前

螢幕的 Run Pre Migration 區段是專門用於在移轉前執行的指令碼。

![啟用執行預移轉的設定。](/tableau/current/zh-tw/server-linux/zh-tw/Img/cmt-plan-script-pre.png)

每個欄位都有一個說明圖示，您可以將游標移到其上方來取得資訊。若要以移轉前的指令碼開始，請選取 Enable，此功能會接著啟用以下欄位。

#### Working Directory

這是指令碼的工作目錄。預設目錄與移轉計劃的資料夾相同。按一下瀏覽按鈕以選取其他資料夾。Reset 按鈕會將目前移轉計劃資料夾還原為工作目錄。

#### Run

此下拉式清單可讓您選擇執行自訂指令碼或搭配參數的可執行檔。

#### Command Executable

如果您從 Run 功能表中選取 Executable with Parameters，則系統會顯示此欄位。這是在移轉之前執行之命令可執行檔的檔案路徑。直接輸入或使用瀏覽按鈕來尋找可執行檔。這是必要欄位。

#### Command Parameters

如果您從 \[執行\] 下拉式功能表中選取 Executable with Parameters，系統就會顯示此欄位。在此處輸入命令列參數，以搭配命令可執行檔使用。

#### 指令碼

如果您從 \[執行\] 功能表中選取 Custom script，請在此輸入移轉前指令碼。系統會以 \*.cmd 檔案的形式執行指令碼。這是必要欄位。

## 步驟 2：移轉後

螢幕的 Run Post Migration 半邊是專門用於在移轉後執行的指令碼。

![設定移轉後指令碼的介面，其中包含可執行檔案和參數欄位。](/tableau/current/zh-tw/server-linux/zh-tw/Img/cmt-plan-script-post.png)

每個欄位都有一個說明圖示，您可以將游標移到其上方來取得資訊。若要以移轉後指令碼開始，請選取 Enable，此功能會接著啟用以下欄位。

#### Working Directory

這是指令碼的工作目錄。預設目錄與移轉計劃的資料夾相同。按一下瀏覽按鈕以選取其他資料夾。Reset 按鈕會將目前移轉計劃資料夾還原為工作目錄。

#### Run

此下拉式清單可讓您選擇執行自訂指令碼或搭配參數的可執行檔。

#### Command Executable

如果您從 Run 功能表中選取 Executable with Parameters，則系統會顯示此欄位。這是在移轉之前執行之命令可執行檔的檔案路徑。直接輸入或使用瀏覽按鈕來尋找可執行檔。這是必要欄位。

#### 命令參數

如果您從 Run 功能表中選取 Executable with Parameters，則系統會顯示此欄位。在此處輸入命令列參數，以搭配命令可執行檔使用。

#### 指令碼

如果您從 Run 功能表中選取 Custom script，請在此輸入移轉後指令碼。系統會以 \*.cmd 檔案的形式執行指令碼。這是必要欄位。

## 步驟 3：繼續執行下一步

準備就緒時，請按一下 Next。

![「下一個」圖示。](/tableau/current/zh-tw/server-linux/zh-tw/Img/cmt-icon-next.png)

## 誰可以執行此動作

具有 Explorer 角色或更高等級角色的 Tableau 站台使用者。若要移轉內容，您必須在來源站台上擁有工作簿的**檢視**和**下載/儲存複本**功能，並在目標站台上擁有目標專案的**檢視**和**發佈**功能。有關詳情，請參閱[權限](https://help.tableau.com/current/server-linux/zh-tw/permissions.htm)。