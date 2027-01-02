---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8a645071f6ceb4bf018d7eb8649b872b2c924b0b701ec68cf85bca6ab6f9bda1
title: 擷取重新整理排程
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server-linux/publish.md
canonical_url: https://help.tableau.com/current/server-linux/zh-tw/publish.htm
source_site: help.tableau.com
content_type: documentation
content_hash: af44b579c24a247a98d919a9481608e5cc8b287e83e894463330f156d7527e16
description: Understand extract refresh schedules for published extracts on Tableau Server.
---
[跳至主要內容](#main-content)

# 擷取重新整理排程

Tableau Desktop 作者和資料負責人可以建立和發佈_擷取_。擷取是原始資料的副本或子集。因為擷取將匯入到資料引擎中，所以連線到擷取的工作簿通常比連線到即時資料的工作簿執行得更快。擷取還可以增加功能。

## 重新整理擷取之前

對 Tableau 10.4 及更早版本中建立的擷取（即 .tde 擷取）執行擷取重新整理操作時，擷取會自動升級為 .hyper 擷取。雖然升級到 .hyper 擷取有許多好處，但是您將無法使用以前版本的 Tableau Desktop 開啟擷取。Tableau 2024.2 是可以開啟任何基於 .tde 的內容的最後一個版本。有關詳情，請參閱[擷取升級為 .hyper 格式](https://help.tableau.com/current/server-linux/zh-tw/extracting_upgrade.htm)。

## 設定重新整理排程

作為伺服器管理員，您可以啟用擷取重新整理工作排程，然後建立、變更和重新指派排程。在 Tableau Desktop 使用者發佈擷取時，可在發佈過程中使用在伺服器上變更的常規排程選項。

您建立的排程具有以下選項：

優先順序

優先順序確定重新整理工作的執行順序，其中 0 為最高優先順序，100 為最低優先順序。優先順序預設情況下設定為 50。

執行模式

執行模式向 Tableau Server 背景程式處理序指明是並行還是串列執行重新整理。並行執行的排程使用所有可用背景程式處理序和執行的串列排程只有一個背景程式處理序。但排程可以包含一或多個重新整理工作，而且每項工作只會使用一個背景程式處理序，無論是平行或順序模式。這意味著平行執行模式的排程將會使用所有**可用**的背景程式處理序以平行執行工作，但是每個工作只會使用一個背景程式處理序。按序排程一次只使用一個背景程式處理序執行一項工作。

預設情況下，執行模式設定為並行，以便重新整理工作能儘快完成。如果您的排程非常大，會使其他排程無法執行，您可能需要將執行模式設定為串列（並設定較低的優先順序）。

頻率

您可以將頻率設定為每小時、每天、每週或每月。

有關資訊，請參閱[建立或修改排程](https://help.tableau.com/current/server-linux/zh-tw/schedule_manage_create.htm)。

## 手動重新整理擷取

在 Tableau Server Web 環境中，伺服器和網站管理員都可以在 \[排程\] 頁面上按需執行擷取重新整理：

- 選取該排程並按一下 \[動作\] \> \[立即執行\] 。

您也可以使用 tabcmd `refreshextracts` 命令從命令列中重新整理擷取。有關詳情，請參閱 [tabcmd 命令](https://help.tableau.com/current/server-linux/zh-tw/tabcmd_cmd.htm)。

## 從 Tableau Desktop 重新整理擷取

Tableau Desktop 使用者可以重新整理他們發佈和擁有的擷取。他們可以透過以下方式執行此操作：

- 發佈時：當作者發佈使用擷取的工作簿或資料來源時，該作者可以將其指派給伺服器重新整理排程。該重新整理可以是完全重新整理或累加式重新整理。
    
    累加式重新整理引用具有日期、日期/時間或整數資料類型的擷取中的欄（如時間戳記）。Tableau 使用此欄來標識需要新增到擷取中的新列。有關詳情，請參閱 Tableau 說明中的[重新整理擷取](https://help.tableau.com/current/pro/desktop/zh-tw/help.htm#extracting_refresh.htm)和[發佈工作簿時排程擷取重新整理](https://help.tableau.com/current/pro/desktop/zh-tw/help.htm#publish_workbooks_schedules.htm)。
- **使用者介面：**在 Tableau Desktop 中，您可以使用 \[從源重新整理\] 、 \[從檔案新增資料\] 和 \[從資料來源新增資料\] 命令，向 Tableau Server 上載新增內容或重新整理其中的擷取。如果 Tableau Server 沒有足夠的認證存取基礎資料，則使用者可能希望執行此操作。有關詳情，請參閱 Tableau 說明中的[更新 Tableau Server 上的擷取](https://help.tableau.com/current/pro/desktop/zh-tw/help.htm#extracting_push.htm)。
- **擷取命令列公用程式：**擷取命令列公用程式隨 Tableau Desktop 一起安裝。您可以使用它附加至或重新整理發佈的擷取。有關詳情，請參閱 Tableau 說明中的 [Tableau Data Extract 命令列公用程式](https://help.tableau.com/current/pro/desktop/zh-tw/help.htm#extracting_TDE.htm)。

## 此區段的其他文章