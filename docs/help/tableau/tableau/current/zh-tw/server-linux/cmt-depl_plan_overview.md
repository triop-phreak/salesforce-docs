---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e6621fc612749ca6a3e990e3f2c6311239be54bd1c08bae99503e26c2ea3f43e
title: 移轉計劃概觀
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server-linux/cmt-depl_plan_overview.md
canonical_url: https://help.tableau.com/current/server-linux/zh-tw/cmt-depl_plan_overview.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c6c53866737dc4bc3fcb9fbeb03280652a8a29a1a47c38efb9e50376fe814ace
description: Understand the Content Migration Tool migration plan process for moving content between projects.
products:
  - Tableau Advanced Management
---
[跳至主要內容](#main-content)

# 移轉計劃概觀

Tableau Content Migration Tool 可簡化在站台和專案之間移轉 Tableau 內容的流程。這個易於遵循的計劃可供稽核、可重複，而且是透過批次處理運作，因此透過一個簡單且有效的程序即可移轉任意數量的工作簿和資料來源。

Content Migration Tool 會顯示內容提示，引導您完成建立或編輯移轉計劃 .一旦您選取來源和目標站點，螢幕頂端就會顯示您的移轉摘要，如下所示：

![從一個網站遷移至另一個網站](/tableau/current/zh-tw/server-linux/zh-tw/Img/ptd-plan-summary.png)

## 移轉內容時的限制

開始移轉之前，請務必先瞭解使用 Content Migration Tool 移轉內容時的限制。有關詳情，請參閱[移轉限制](https://help.tableau.com/current/server-linux/zh-tw/cmt-migration_limitations.htm)。

## 加密金鑰

每個移轉計劃檔案的產生都會附帶建立該計劃之應用程式專屬的加密金鑰。如果需要透過並非原始產生該檔案的應用程式執行移轉計劃，則可以共用加密金鑰。共用加密金鑰時，您將需要覆寫應用程式中的現有金鑰，才能執行移轉計劃。若要檢視加密金鑰，請選取Help\>Settings。

![含許多舊授權金輪、診斷與安全加密金輪選項的設定功能表。](/tableau/current/zh-tw/server-linux/zh-tw/Img/cmt-plan-encryption.png)

如果要將 Content Migration Tool 主控台執行器用於移轉計劃，您必須在執行計劃之前使用 `tabcmt-runner encryption` 命令來指定加密金鑰。有關詳情，請參閱[使用 Tableau Content Migration Tool 控制台執行器](https://help.tableau.com/current/server-linux/zh-tw/cmt-deployment_console_runner.htm)。

## 移轉流程

### 步驟 1：開始

移轉過程的核心是建立計劃，您可以儲存計劃並再次用於日後移轉或視需要修改及更新計劃。第一步選擇是否建立新計劃，或選取先前儲存的計劃。

若要建立新計劃，請按一下Create New Plan。如果您已經建立移轉計劃，而且想要使用它，請按一下 Browse for a Plan。

![標記為「建立新計劃」與「瀏覽計劃」的按鈕。](/tableau/current/zh-tw/server-linux/zh-tw/Img/ptd-plan-start.jpg)

預設情況下，所有儲存的移轉計劃都會儲存在「我的文件」資料夾的 `Tableau Content Migration Tool Plans` 資料夾中。所有移轉計劃都會以 `.tcmx` 副檔名來儲存，並單獨列出最近存取過的計劃，以便您輕鬆選取：

![「建立新計劃」、「瀏覽計劃」與檢視「最近」計劃的路徑。](/tableau/current/zh-tw/server-linux/zh-tw/Img/ptd-plan-recent.png)

您可以選取最近存取的計劃，並將其複製以修改計劃，並將其儲存為新的計劃。選取要複製的計劃，並按一下 Duplicate。

![重複的圖示。](/tableau/current/zh-tw/server-linux/zh-tw/Img/cmt-icon-duplicate.png)

### 步驟 2：計劃

Content Migration Tool 會引導您以六個步驟建立或編輯移轉計劃。

按一下每個步驟以取得詳細指示：

- [移轉計劃：站台](https://help.tableau.com/current/server-linux/zh-tw/cmt-plan_servers.htm)
- [移轉計劃：來源專案](https://help.tableau.com/current/server-linux/zh-tw/cmt-plan_source_projects.htm)
- [移轉排程：工作簿](https://help.tableau.com/current/server-linux/zh-tw/cmt-plan_workbooks.htm)
- [移轉排程：發行資料來源](https://help.tableau.com/current/server-linux/zh-tw/cmt-plan_datasources.htm)
- [移轉計劃：權限和擁有權](https://help.tableau.com/current/server-linux/zh-tw/cmt-plan_users.htm)
- [移轉計劃：移轉指令碼](https://help.tableau.com/current/server-linux/zh-tw/cmt-plan_scripts.htm)
- [移轉計劃：計劃選項](https://help.tableau.com/current/server-linux/zh-tw/cmt-plan_options.htm)

### 步驟 3：移轉

完成計劃之後，您現在已準備好執行移轉的批處理。當您達到移轉的最後一個步驟時，會顯示計劃摘要供您驗證：

![檢閱計劃摘要，其中包含詳細說明審閱來源、目標、項目、工作簿、已發布資料來源和自動存檔的資料來源清單。](/tableau/current/zh-tw/server-linux/zh-tw/Img/ptd-plan-summary-verification.png)

如果您想要變更計劃的任何層面，可以按一下左側側邊欄中的某個區段以直接轉至該階段。當您準備好時，請按一下 Run 以開始移轉。

當您按一下 Run 時，移轉工具將提示您計劃中任何未儲存的元素。根據預設，在您按一下 Yes 時，將儲存任何未儲存的元素。請記住，您永遠都可以在不做任何變更的情況下保留先前的計劃，方法是在移轉程序的「開始」階段複製先前的計劃。

![確認計劃儲存的選項。](/tableau/current/zh-tw/server-linux/zh-tw/Img/ptd-plan-save-confirm.png)

您的移轉計劃將會執行，且狀態列會顯示整體計劃的進度以及傳送至目的地伺服器的每個工作簿。

![說明 2019 年來源工作簿和測試資料下載的進度條。](/tableau/current/zh-tw/server-linux/zh-tw/Img/ptd-plan-status.png)

計劃執行完成時，您可以按一下畫面底部的索引標籤以取得有關移轉的詳情。

#### 已發佈工作簿

Published Workbooks 詳細說明新發佈工作簿及其移轉所在的專案。

![顯示已發佈工作簿、專案以及用於查看 Tableau Server 上的資料連結的資料表。](/tableau/current/zh-tw/server-linux/zh-tw/Img/ptd-plan-pub-workbooks.png)

#### 已發佈資料來源

Published Data Sources 詳細說明新的發行資料來源以及其移轉所在的專案。

#### 輸出

Output 索引標籤詳細說明計劃的移轉記錄。

![有關「Tableau 內容遷移工具」執行的資訊。](/tableau/current/zh-tw/server-linux/zh-tw/Img/ptd-plan-output.png)

您可以按一下 Save Log 儲存該記錄。

![「儲存記錄檔」圖示。](/tableau/current/zh-tw/server-linux/zh-tw/Img/cmt-icon-save-log.png)

#### 錯誤和警告

Errors and Warnings 索引標籤醒目提示移轉期間發生的任何問題。

![錯誤和警告資料表，包含訊息、工作簿或資料來源以及專案。](/tableau/current/zh-tw/server-linux/zh-tw/Img/ptd-plan-errors.png)

您可以更正這些問題並重新執行計劃。完成移轉並儲存您的計劃之後，請按一下 Done 以完成移轉。

![「完成」圖示。](/tableau/current/zh-tw/server-linux/zh-tw/Img/cmt-icon-done.png)

## 誰可以執行此動作

具有 Explorer 角色或更高等級角色的 Tableau 站台使用者。若要移轉內容，您必須在來源站台上擁有工作簿的**檢視**和**下載/儲存複本**功能，並在目標站台上擁有目標專案的**檢視**和**發佈**功能。有關詳情，請參閱[權限](https://help.tableau.com/current/server-linux/zh-tw/permissions.htm)。

## 此區段的其他文章