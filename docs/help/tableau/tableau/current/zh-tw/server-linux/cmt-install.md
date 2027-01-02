---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d1100d6b3c621a47513beecf17047d1b49bd323f91ae27d6d1d103bfc01b9967
title: 安裝 Tableau Content Migration Tool
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server-linux/cmt-install.md
canonical_url: https://help.tableau.com/current/server-linux/zh-tw/cmt-install.htm
source_site: help.tableau.com
content_type: documentation
content_hash: befe26c0be60eb4b7f106b826d13b8394d71fa48ae3e80034f690aa9512e998e
description: Install or upgrade the Content Migration Tool on Windows, including command-line install switches.
products:
  - Tableau Advanced Management
---
[跳至主要內容](#main-content)

# 安裝 Tableau Content Migration Tool

安裝 Tableau Content Migration Tool 簡單又輕鬆。

## 安裝需求

Content Migration Tool 工具可從 Windows 電腦中執行，並且可以使用有效的 Advanced Management 授權連線到 Tableau Cloud 站點 和 Tableau Server 19.3 及更高版本。有關相容版本的詳情，請參閱 [開始使用 Tableau Content Migration Tool](https://help.tableau.com/current/server-linux/zh-tw/cmt-getting-started.htm)。

安裝 Content Migration Tool 的電腦必須滿足以下要求：

- Microsoft Windows 10 或更高版本 (x64)
- Intel Core i3 或 AMD Ryzen 3（雙核心）
- 4 GB 記憶體或更大
- 可以連線到來源和目的地站點。兩個站台均必須擁有有效 [Advanced Management](https://help.tableau.com/current/server-linux/zh-tw/itm_intro.htm) 授權方可遷移內容。
- 2 GB HDD 或更大。所在包含 `\temp` 資料夾的磁碟機必須有足夠的磁盤空間，以儲存單次遷移中的所有內容副本。所有內容都存儲在本機磁碟中，並在遷移完成後刪除。
- 有足夠的可用磁碟空間來容納應用程式及其記錄。

此外，請確認已在 Tableau Server 上啟用 REST API（這是預設值）。請使用 `tsm configuration get -k api.server.enabled` 命令進行這項確認。傳回值若為 `true` ，表示 REST API 已啟用。若要啟用 REST API，請使用 `tsm configuration set` 命令。有關詳情，請參閱 [api.server.enabled](https://help.tableau.com/current/server-linux/zh-tw/cli_configuration-set_tsm.htm#rest_api_enabled)。

## 安裝 Content Migration Tool

若要安裝 Content Migration Tool：

1. 從 [Tableau Advanced Management](https://www.tableau.com/zh-tw/support/releases/server-management) 下載頁面下載適用於您的 Tableau Server 版本的 Content Migration Tool 安裝程式 (`Tabcmt-64bit-<version>.exe`)。
2. 執行 Content Migration Tool 安裝程式：
    
    **附註：**執行 Content Migration Tool 安裝程式會覆寫先前的版本。
3. 詳閱 EULA 之後，選取 I agree to the license terms and conditions，再按一下 Install。
4. 如果開啟「使用者帳戶控制」對話方塊，請按一下 Yes 以允許安裝程式進行變更。

## 升級 Content Migration Tool

升級至最新版 Content Migration Tool 可確保您充分利用每個新版本中包含的最新功能與修正。

**重要資訊：**

- 執行 Content Migration Tool 安裝程式會覆寫先前的版本。
- Content Migration Tool 不支援並行安裝先前的版本。

若要升級 Content Migration Tool：

1. 登入已安裝 Content Migration Tool 的機器。如果有已開啟的 Content Migration Tool 執行個體，請儲存您的遷移計畫並離開該應用程式。
2. 按照[安裝 Content Migration Tool](#install-cmt)中列出的步驟下載最新安裝程式並完成升級。

## 使用命令列安裝 Content Migration Tool

如果您是電腦的本機管理員，則可以使用命令列安裝 Content Migration Tool。

### 安裝參數

使用命令列為安裝程式指定一個或多個參數。例如：

`Tabcmt-64bit-2022-3-0.exe /quiet /norestart`

<table class="simple-table"><colgroup><col><col><col></colgroup><tbody><tr><td>參數</td><td>描述</td><td>註解</td></tr><tr><td><code>/install</code> | <code>/repair</code> | <code>/uninstall</code> | <code>/layout</code> "<code>&lt;directory&gt;</code>"</td><td><p>執行安裝程式安裝、修復或解除安裝 <span class="mc-variable Variables.PT_deploy variable">Content Migration Tool</span>，或使用 <code>/layout</code> 在指定的目錄中建立安裝套件組合的完整本機複本。</p></td><td>預設為安裝、顯示 UI 及所有提示。如果未在全新安裝指定目錄，則會使用 <code>C:\Program Files\Tableau\Tableau Content Migration Tool</code>。若已安裝 <span class="mc-variable Variables.PT_deploy variable">Content Migration Tool</span>，安裝程式將採用與目前安裝相同的位置。</td></tr><tr><td><code>/passive</code></td><td><p>以最基本的 UI 且不出現提示來執行安裝程式。</p></td><td>採用 <code>/passive</code> 模式安裝時，<span class="mc-variable Variables.PT_deploy variable">Content Migration Tool</span> 不會自動啟動。開始 <span class="mc-variable Variables.PT_deploy variable">Content Migration Tool</span>, 手動開啟應用程式。</td></tr><tr><td><code>/quiet</code> | <code>/silent</code></td><td><p>以無人參與的完全無提示模式執行安裝程式。不會顯示 UI 或提示。</p></td><td>採用 <code>/silent</code> 或 <code>/quiet</code> 模式安裝時，<span class="mc-variable Variables.PT_deploy variable">Content Migration Tool</span> 不會自動啟動。開始 <span class="mc-variable Variables.PT_deploy variable">Content Migration Tool</span>, 手動開啟應用程式。<p class="note"><b>附註：</b>使用 <code>/silent</code> 或 <code>/quiet</code>，請勿兩者都使用。</p></td></tr><tr><td><code>/norestart</code></td><td><p>即使不需要重新啟動，也可以在不重新啟動 Windows 的情況下，執行安裝程式。</p></td><td><p class="note"><strong>附註：</strong>在某些極少數情況下，即便使用此選項，也無法禁止重新啟動。例如，在安裝其他軟體的過程中，跳過之前的系統重新啟動作業時，很可能會發生這種情況。</p></td></tr></tbody></table>

## 誰可以執行此動作

在機器上具有管理員存取權的使用者。