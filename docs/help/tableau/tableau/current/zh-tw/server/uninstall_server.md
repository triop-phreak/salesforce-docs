---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4a41e50ce3b6be4a0f01e9f7f78391f76766d2a2ed5afc3ecf3425cc45a5e5e6
title: 卸載 Tableau Server
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server/uninstall_server.md
canonical_url: https://help.tableau.com/current/server/zh-tw/uninstall_server.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 99e286c3930db9f9dfd07b16ab8b676f070b5e868633e10f644475c1722aea43
description: Uninstall a version of Tableau Server.
---
[跳至主要內容](#main-content)

# 卸載 Tableau Server

請勿在升級前解除安裝 Tableau。有關升級的詳情，請參閱[升級 Tableau Server (Windows)](https://help.tableau.com/current/server/zh-tw/sug_plan.htm)。

從版本 2018.2 開始，可以同時安裝多個版本的 Tableau Server。這可讓您在現有版本執行時執行大部分升級，縮短停機時間並減少對使用者造成的影響。升級之後，您可以解除安裝以前版本。這樣做可釋放磁碟空間。您不需要解除安裝以前版本。

本文介紹了升級至更新版本之後，如何解除安裝以前版本。

## 解除安裝和完全移除 Tableau Server

Windows 版 Tableau Server 支援兩種主要「卸載」方案：

- **解除安裝 Tableau Server：**_升級至_新版本的 Tableau Server 之後，您可以解除安裝以前版本以釋放磁碟空間。繼續閱讀關於解除安裝 Tableau 的資訊。
- **移除 Tableau Server：**如果要從電腦中完全移除 Tableau Server，您可以使用 Tableau 提供的指令碼來移除 Tableau Server 及所有相關檔案。_這將移除所有資料以及伺服器元件，因此，只要在確信要將電腦重設為 Tableau 之前的狀態時，才應執行此操作。_如果技術支援部門在排查安裝問題時建議執行此步驟，您可能需要這樣做。我們建議您在移除 Tableau 前建立資料備份。請將該備份檔案儲存到電腦上不屬於 Tableau 安裝的安全位置。在不先解除安裝任何版本的情況下，完全移除 Tableau Server。指令碼將卸載在電腦上找到的所有現有版本。如果已經卸載了現有版本，而現在想要完全移除 Tableau，您可能會發現指令碼在一個臨時位置執行此操作。有關更多詳細資料，請參閱[從電腦中移除 Tableau Server](https://help.tableau.com/current/server/zh-tw/remove_tableau.htm)。

## 卸載 Tableau Server 版本

從一個 TSM 版本升級至另一個版本時，在升級完成前必須保留以前版本。_然後_，您可以解除安裝。

使用控制台在升級後解除安裝以前版本 Tableau Server。從版本 2018.2 開始，您可以同時安裝多個版本的 Tableau Server。所有已安裝版本都可在控制台中看到，但只有一個版本正在執行（正在執行的版本通常將是您升級到的版本，但如果未完成升級過程，則該版本將是某個以前的版本）。完成升級之後，您可以解除安裝以前版本。

**重要資訊：**從版本 2018.2 開始，解除安裝 Tableau Server 將不會建立您資料的備份。最佳做法是在升級或解除安裝 Tableau 之前，先建立資料備份。這樣做可確保您在決定要執行此動作時可以重新安裝和還原資料。請將該備份儲存到電腦上不屬於 Tableau Server 安裝的安全位置。

解除安裝 Tableau Server 的某個版本：

1. 開啟控制台，按一下「卸載程式」，並找到要卸載的版本。
    
    確保選取要卸載的正確版本：
    
    - 卸載以前版本的 Tableau Server 不會影響正在執行的版本，而只會從這些以前的版本中移除不必要的檔案。
    - **請勿**解除安裝目前正在執行的版本。解除安裝正在執行的目前 Tableau Server 版本會停止伺服器並移除特定於伺服器的檔案和資料夾，但會留下某些元素。解除安裝不會建立存放庫資料備份。
2. 在選取了 Tableau Server 版本的情況下，按一下「卸載」。

## 此區段的其他文章