---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3f34c59197d45b1c77bcb8c6de3108a9ef5bcff7e7f2a7b18b534bc7a5f4972f
title: 使用 Content Migration Tool 命令列介面
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server-linux/cmt-command_line.md
canonical_url: https://help.tableau.com/current/server-linux/zh-tw/cmt-command_line.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c8ced05415990e757fe94cd8807d62af6ebf11577f73fac2288effb86e4d2c7a
description: Reference for the Content Migration Tool tabcmt.cmd command-line interface for migrate, license, and update.
products:
  - Tableau Advanced Management
---
[跳至主要內容](#main-content)

# 使用 Tableau Content Migration Tool 命令列介面

Tableau Content Migration Tool 包含位於安裝資料夾中的命令列介面 `tabcmt.cmd`。預設安裝資料夾為 `%PROGRAMFILES%\Tableau\Tableau Content Migration Tool`（32 位元 Windows）或 `%PROGRAMFILES(x86)%\Tableau\Tableau Content Migration Tool`（64 位元 Windows）。

**附註：**`tabcmt.cmd` 公用程式與 Content Migration Tool 控制台執行器 `tabcmt-runner.exe` 不同。此主控台執行器是一個獨立的命令列公用程式，可用來透過命令列執行移轉。有關使用 Content Migration Tool 控制台執行器的詳情，請參閱[使用 Tableau Content Migration Tool 控制台執行器](https://help.tableau.com/current/server-linux/zh-tw/cmt-deployment_console_runner.htm)。

以下是可與 `tabcmt` 命令列搭配使用的命令：

- [migrate](#migrate)
- [help](#help)
- [update](#update)
- [version](#version)

## migrate

開啟移轉計劃檔案至 GUI 中的移轉步驟：

tabcmt migrate <plan file>

## help

顯示命令列介面及可用命令的一般說明。

### 範例

顯示所有可用的命令：

tabcmt help

顯示特定命令的說明和使用情況資訊：

tabcmt help <command>

## license

已於 2022 年 7 月棄用。

此命令僅適用於舊版授權。管理目前使用者的應用程式授權。

### 範例

顯示目前的授權資訊：

tabcmt license

移除/停用目前的授權：

edt license remove

設定/啟動序列金鑰或離線授權金鑰：

tabcmt license <key>

使用授權檔案設定/啟動：

tabcmt license <file path> \[--passphrase=<password>\]

## update

管理應用程式更新的選項。

### 範例

顯示目前的更新設定：

tabcmt update

啟用或停用自動更新通知：

tabcmt update --disabled=<true|false>

設定偵測/下載更新的來源 URL：

tabcmt update --url=<url>

啟用或停用顯示 Beta 更新的功能。設定為 false 以僅顯示穩定性更新。

tabcmt update --beta=<true|false>

## version

顯示目前的應用程式版本資訊。

tabcmt version

## 誰可以執行此動作

若要使用命令列介面，您必須具備以下所有項目：

- Content Migration Tool 機器上的管理員權限。
- 具有 Explorer 角色或更高等級角色的 Tableau 站點使用者帳戶。
- 在來源站點上檢視及下載工作簿/儲存副本權限。
- 目的地站點的發佈權限。