---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ea46453f0dabb9ded94a3475cac969bf3781508a498a4967f6e8d14f6875b1f5
title: 檢視伺服器版本
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server-linux/version_server_view.md
canonical_url: https://help.tableau.com/current/server-linux/zh-tw/version_server_view.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 237e9be44636376eb2a66e18a024cade2b3202022803d8570cceae428621496a
description: View the Tableau Server and TSM version numbers.
---
[跳至主要內容](#main-content)

# 檢視伺服器版本

您正在執行的 Tableau Server 版本很重要。它決定您可以使用的功能。版本在您升級時也很重要，因為在某些情況下，您升級的方式取決於您從什麼版本升級以及您要升級到的版本。一旦瞭解如何找到版本，就很容易找到它。

- 在 Tableau Server 中檢視版本 — 所有伺服器使用者都可以從伺服器 Web UI 中的 \[說明\] 功能表檢視 Tableau Server 的版本。
- 在 Tableau Services Manager (TSM) 中檢視版本 — TSM 管理員可以從 TSM 命令列 (CLI) 檢視 TSM 和 Tableau Server 的版本。

## 從 Tableau Server Web UI 檢視伺服器版本

- 登入 Tableau Server 後，按一下資訊圖示 (![資訊圖示。](/tableau/current/zh-tw/server-linux/zh-tw/Img/icon_info.png)) 和 關於 Tableau Server。
    
    ![包含搜尋說明、伺服器說明、支援和關於 Tableau Server 選項的下拉式功能表。](/tableau/current/zh-tw/server-linux/zh-tw/Img/help_menu.png)
    
    Tableau Server 的版本列於 \[關於 Tableau Server\] 對話方塊中：
    
    ![包含 Tableau Server 版本 2018.2.5 (20182.18.1214.0751) 和 64 位元 Linux 的對話方塊。](/tableau/current/zh-tw/server-linux/zh-tw/Img/about_server_linux.png)

## 從 TSM 命令列檢視伺服器版本和 TSM 版本

1. 在初始節點（安裝了 TSM 的節點）上以管理員身分開啟命令提示字元。
2. 執行以下命令：
    
    `tsm version`

輸出顯示 Tableau Services Manager (TSM) 和 Tableau Server 的版本。

例如：

C:\\>tsm version  
Tableau Services Manager command line version 20182.18.1214.0751.  
Tableau Server version 20182.18.1214.0751.

## 簡短版本、長版本和版本代碼

在大多數情況下，當您需要知道版本號碼時，您需要知道「簡短」版本的號碼。此版本號碼顯示於 \[關於 Tableau Server\] 對話方塊中，由三個部分組成：主要、次要和維護版本。簡短版本號碼的格式為：`nnnn.n.n`。例如：`2018.2.5`。

長版本號碼包括主要和次要版本號碼以及其他特定於版本的資訊，格式為：`nnnnn.nn.nnnn.nnnn`，例如：20182.18.1214.0751。當您在本文件中看到 `<version_code>` 引用時，其指的是長版本號碼。文件中對 `version_code` 或長版本號碼引用最常見的是當我們討論安裝位置、指令碼路徑或資料桶目錄時。

Tableau Server 安裝在 `/packages` 目錄中，其子目錄的路徑名稱中包含長版本號碼。這意味著當您導覽至 `/packages` 目錄中的位置時，您需要包含長版本號碼。例如，`/scripts` 目錄：`/opt/tableau/tableau_server/packages/scripts.<version_code>/`。

例如：`/opt/tableau/tableau server/packages/scripts.20182.18.1214.0751`

### 尋找長版本號碼

長版本號碼也顯示在 \[關於 Tableau Server\] 對話方塊中，用括號括起：

![突出顯示版本的 Tableau Server 版本資訊對話方塊。](/tableau/current/zh-tw/server-linux/zh-tw/Img/about_server_linux-long.png)