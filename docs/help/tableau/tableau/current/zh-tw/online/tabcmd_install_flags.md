---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 38b0556acd8ac170ba3d9f686b3eed6a8ddb9ace28b11d5cec5695972da8f94f
title: tabcmd 的安裝參數和屬性 (Windows)
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/online/tabcmd_install_flags.md
canonical_url: https://help.tableau.com/current/online/zh-tw/tabcmd_install_flags.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 07857996d79f04e5d178efb93d7998a2335c0b74e8d861c4afabd4333329f097
description: Reference for install switches and properties for tabcmd on Windows.
---
[跳至主要內容](#main-content)

# tabcmd 的安裝參數和屬性 (Windows)

**重要提示：**在 2024 年 8 月至 2025 年 3 月期間，Tableau Cloud 站台已移轉至 Salesforce 的 [Hyperforce](https://help.salesforce.com/s/articleView?id=000388902&type=1)。由於移轉，tabcmd 1.0 不再受支援。請盡快規劃移轉至 tabcmd 2.0，以確保不會受到影響。這項淘汰不會影響 Tableau Server。

**附註：**在大多數情況下，必須將 Tableau Cloud 與 tabcmd 命令列公用程式 2.0 (tabcmd 2.0) 結合使用。Tabcmd 2.0 可從 [Tableau tabcmd](https://tableau.github.io/tabcmd) 取得。此新版本可讓您在 MacOS 和 Linux 上執行 tabcmd 命令、使用個人存取權杖 (PAT) 進行驗證，並讓您符合多重要素驗證 (MFA) 要求。版本 2.0 依據基於 Python 的 Tableau Server 用戶端 (TSC) 中可用的公用端點建置。

透過 Windows 的命令列安裝 Tableau Server 命令列公用程式 (tabcmd) 版本 2019.4.0 或更新版本時，可以使用下列參數。

**附註：**tabcmd 安裝程式的 Linux 版本沒有相等的參數。

<table class="simple-table"><colgroup><col style="width: 25%;"><col><col></colgroup><tbody><tr><td>參數</td><td>描述</td><td>註解</td></tr><tr><td><code>/install</code> | <code>/repair</code> | <code>/uninstall</code> | <code>/layout</code> "<code>&lt;directory&gt;</code>"</td><td><p>執行安裝程式以安裝、修復或解除安裝 tabcmd，或使用 <code>/layout</code>，在指定的目錄中建立安裝套件組合的完整本機複本。</p></td><td>預設為安裝、顯示 UI 及所有提示。如果未在全新安裝指定目錄，則會使用 <code>C:\Program Files\Tableau\Tableau Server\&lt;version&gt;\extras\Command Line Utility</code>。</td></tr><tr><td><code>/passive</code></td><td><p>以最基本的 UI 且不出現提示來執行安裝程式。</p></td><td>&nbsp;</td></tr><tr><td><code>/quiet</code> | <code>/silent</code></td><td><p>以無人參與的完全無提示模式執行安裝程式。不會顯示 UI 或提示。</p></td><td><p class="note"><b>附註：</b>使用 <code>/silent</code> 或 <code>/quiet</code>，請勿兩者都使用。</p></td></tr><tr><td><code>/norestart</code></td><td><p>即使不需要重新啟動，也可以在不重新啟動 Windows 的情況下，執行安裝程式。</p></td><td><p class="note"><strong>附註：</strong>在某些極少數情況下，即便使用此選項，也無法禁止重新啟動。例如，在安裝其他軟體的過程中，跳過之前的系統重新啟動作業時，很可能會發生這種情況。</p></td></tr><tr><td><code>/log "&lt;log-file&gt;"</code></td><td><p>將資訊記錄到指定的檔案和路徑。</p><p>預設情況下，會在使用者的 <code>%TEMP%</code> 資料夾中建立記錄檔，且命名慣例為 <code>Tableau_Server_Command_Line_utility_&lt;version_code&gt;.log</code>。</p></td><td><p>若未指定檔案位置，則記錄檔會寫入至使用者的「TEMP」資料夾 (<code>C:\Users\&lt;username&gt;\AppData\Local\Temp</code>)。安裝之後，請檢查此記錄檔中是否有錯誤。</p><p>範例：<code>&lt;Setup file&gt; /silent /log "C:\Tableau\Logs\tabcmd-Install" ACCEPTEULA=1 </code></p></td></tr></tbody></table>

<table class="simple-table"><colgroup><col style="width: 25%;"><col><col></colgroup><tbody><tr><td>屬性</td><td>描述</td><td>註解</td></tr><tr><td><code>ACCEPTEULA=1|0</code></td><td>接受使用者授權合約 (EULA)。需要無訊息、無提示和被動安裝。1 = 接受 EULA，0 = 不接受 EULA。</td><td><p>如果使用 <code>/passive</code>、<code>/silent</code> 或 <code>/quiet</code> 時未包含此命令，則無法以無提示模式執行安裝程式。</p><p>如果包含但設定為 0，安裝程式便會失敗。</p></td></tr><tr><td><code>INSTALLDIR="&lt;path\to\installation\directory&gt;"</code></td><td>將 tabcmd 安裝到指定的非預設安裝位置。</td><td><p>指定用來安裝 tabcmd 的位置。若未使用，則 tabcmd 會安裝到 <code>C:\Program Files\Tableau\Tableau Server\&lt;version_code&gt;\extras\Command Line Utility</code></p><p>範例：<code>&lt;Setup file&gt; /silent INSTALLDIR="C:\tabcmd"
					</code></p></td></tr></tbody></table>