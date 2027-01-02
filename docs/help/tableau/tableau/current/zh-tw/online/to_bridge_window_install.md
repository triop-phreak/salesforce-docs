---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ece11c847ee75ea66406194a456f03a7c4515b9dd9b8d0952218835e1b2ae0ae
title: 安裝 Windows 用戶端
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/online/to_bridge_window_install.md
canonical_url: https://help.tableau.com/current/online/zh-tw/to_bridge_window_install.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 28dbbd1a74e91e2b658db30ce25833c1ca6e81db3bb2d3aa6720916dc5eea8d5
description: Install and upgrade the Tableau Bridge Windows client.
products:
  - Tableau Cloud
---
[跳至主要內容](#main-content)

# 安裝 Windows 用戶端

如果是 Windows 安裝，Tableau 建議將 Bridge 用戶端安裝在防火牆後面的專用機器上，這樣它就不會與其他應用程式競爭資源。一台電腦只能安裝一個用戶端。

### Bridge 用戶端要求

以下是 Bridge 用戶端的管理與存取要求。

- 需要 Bridge 用戶端 UI 來執行互動登入 Tableau Cloud。
- 開機驅動程式上的_使用者個人資料_，用於存放 `My Tableau Bridge Repository.` 內容
- 登入使用者必須是該電腦的本機管理員或有同等權限才能在「服務」模式下執行 Bridge 用戶端。
- 存取特定於當前登入使用者的作業系統保存庫進行存放：
    - 特定於 Windows 工作階段的當前登入使用者的線上伺服器登入權杖。
    - 遠端擷取請求的資料連線認證（簡單登入資訊）。

### 系統建議

Bridge 可用於 Windows 作業系統。也可以在虛擬電腦中安裝用戶端。有關支援的 Windows 版本以及其他建議的更多資訊，請檢閱[規劃您的 Bridge 部署](https://help.tableau.com/current/online/zh-tw/to_bridge_scale.htm)。[規劃您的 Bridge 部署](https://help.tableau.com/current/online/zh-tw/to_bridge_scale.htm)

## 安裝 Bridge

請按照以下程序安裝 Windows Bridge 用戶端。無需 Tableau 產品金鑰即可安裝或使用用戶端。

1. 從 Tableau 網站中的[下載](https://www.tableau.com/zh-tw/support/releases/bridge)頁面下載安裝程式。建議您下載該頁面中的最新版本以利用最新的安全行與功能更新。
2. 執行該安裝程式。可以使用共用的 Windows 服務帳戶安裝用戶端。
    
    用於執行用戶端的帳戶是設定時登入 Windows 的帳戶。
    
    如果用戶端設定有單獨的本機使用者帳戶，則在不重新安裝 Bridge 的情況下無法將該帳戶變更為共用服務帳戶。若要變更帳戶，請以目前使用者身分解除安裝Bridge，登入共用服務帳戶，然後重新安裝並設定 Bridge。
    
    對於服務模式，Windows 使用者帳戶必須是電腦上本機管理員群組的成員。此外，若要重新整理檔案型的資料來源，帳戶必須擁有託管資料網路共用磁碟機的網域存取權限。
3. 出現提示後，請接受授權合約以繼續。
4. （可選）按一下「自訂」進行自訂安裝。可以變更以下任何選項：
    
    - **安裝位置：**可以指定其他位置安裝用戶端。除非 Windows 管理員已明確變更使用者的預設設定檔設定，否則即使 Bridge 用戶端安裝在個別磁碟機（例如 D:）上，TEMP 目錄和使用者設定檔也將位於系統磁碟機（例如 C:）上。這是硬碟容量和效能規劃的重要考慮因素。有關更多資訊，請參閱 [Windows 磁碟空間規劃](https://help.tableau.com/current/online/zh-tw/to_bridge_scale.htm#disk-windows)。
    - **建立桌面捷徑：**如果不想為 Bridge 自動建立桌面捷徑，請清除該核取方塊。
    - **建立「開始」功能表捷徑：**如果不想將 Bridge 捷徑自動新增至「開始」功能表，請清除該核取方塊
    - **啟用錯誤報告：**如果 Bridge 出現問題並意外關閉，將會產生崩潰轉儲檔案和記錄，並傳送給 Tableau。要關閉此選項，請在安裝過程中清除此核取方塊。也可以在安裝後在用戶端中停用此選項（或重新啟用）。有關詳情，請參閱[錯誤報告](#error_reports)。
5. 按一下「安裝」開始用戶端安裝。

安裝用戶端後，可透過以下兩種方式啟動用戶端：按兩下桌面上的 Bridge 捷徑，或者從 Tableau Desktop 中啟動（如果 Tableau Desktop 與 Bridge 安裝在同一台電腦上）。

### 關於我的 Tableau Bridge 存放庫

在 Bridge 安裝過程中，會在安裝用戶端的電腦上建立名為**「我的 Tableau Bridge 存放庫」**的資料夾。此存放庫資料夾包含 Bridge 正常工作所需的重要子資料夾，比如**「記錄」**與**「設定」**。

存放庫資料夾建立在「文件」資料夾中：_\\Users\\<user>\\Documents\\我的 Tableau Bridge 存放庫_。

**重要資訊：**強烈建議不要變更 Bridge 作為其存放庫使用的資料夾。

## 升級 Bridge

與最新版本 Bridge 保持同步，確保可以利用新功能、安全更新和效能修正項目。請根據您的環境與冗餘需求，從下列三種升級方法中選擇一種。

### 方法 1：平行升級（建議）

如需要將停機時間降至最低並確保後援狀態時，請對只有單一 Bridge 用戶端的集區使用此方法。這包括在獨立硬體上安裝新版本。

**要執行平行升級：**

1. **安裝新用戶端**：在新電腦上安裝最新的 Tableau Bridge 用戶端（請參閱 [安裝 Bridge](https://help.tableau.com/current/online/zh-tw/to_bridge_install.htm) 一節）。
2. **加入集區**：將此新用戶端新增至與您現有用戶端相同的集區。（請參閱 [設定集區](https://help.tableau.com/current/online/zh-tw/to_enable_bridge_live_connections.htm)）。
3. **停止使用舊用戶端**：在舊電腦上，停止 Bridge 用戶端：

- 如果在**服務模式**下執行：請在左下角將模式變更為**「應用程式」**，以確保服務完全停止。
- 選取**「設定」**\>**「結束」**。

1. **驗證**：監視您的 Bridge 作業運作狀況，以確保新用戶端穩定。
2. **停用**：確認穩定性後，從集區中移除舊用戶端：

- 在 Tableau Cloud 中開啟集區設定，找到舊電腦，然後按一下**「刪除」**。

- **清理**：請先等候擷取重新整理逾時期間結束（預設為 24 小時），再停用舊硬體或重新調整其用途。

### 方法 2：升級有多個用戶端的集區

如果您的集區包含多個使用中用戶端，集區固有的備援可讓您就地升級，而無需額外硬體。

**安全升級：**

1. **升級一個用戶端**：在集區中選取一台電腦，並依照下列**非平行升級**步驟操作。
2. **隔離以進行測試**：第一個用戶端升級並恢復線上後，請暫時停止集區中的其他（舊版）用戶端，以強制透過新版本處理作業。

**附註：**要停止它們，請從**「服務」**切換至 **「應用程式」**模式，然後選取**「設定」** > **「結束」**。

1. **監視**：驗證已升級用戶端上 Bridge 作業的運作狀況。
2. **完成集區**：確認穩定性後，在集區中的其餘電腦上重複升級流程。

### 方法 3：非平行升級（單一電腦）

如果您無法使用獨立硬體，且必須在現有電腦上升級，請執行以下步驟。

**警告：** 在此過程中，Bridge 作業將不會執行，且您將無法進行並排比較以確認穩定性。

**在單一電腦上升級**：

1. **結束目前用戶端**：\* 如果正在**服務模式**下執行，請先切換至**應用程式**模式以停止背景服務。

- 選取**「設定」**\>**「結束」**。

1. **安裝更新**：執行新版 Tableau Bridge 的安裝程式。這將覆寫現有版本，同時保留您的設定。
2. **重新啟動**：安裝後，用戶端會自動啟動。如果您先前使用**服務模式**，請將開關切換回**服務**。

### 升級後驗證

無論使用哪種方法，升級後請務必驗證以下內容：

- **模式**：確保用戶端處於正確模式（服務與應用程式）。
- **狀態**：確認用戶端在 Bridge 介面中顯示「已連線」和「就緒」。
- **逾時**：對於已移除的用戶端，如果您已自訂預設的 24 小時逾時，請參閱您的 [dataSourceRefreshSettings](https://help.tableau.com/current/online/zh-tw/to_sync_change_computer_site.htm)。

## 錯誤報告

可透過向 Tableau 自動傳送錯誤報告幫助改進 Bridge。錯誤報告因 Bridge 用戶端必須意外關閉（崩潰）時傳送給 Tableau 的崩潰傾印檔案組成。Tableau 使用這些檔案確定與解決導致用戶端意外關閉的問題。

**重要資訊：**如果您的資料須遵守任何隱私法規，請關閉此選項。

### 錯誤報告的內容

加密包由以下檔案組成：崩潰和核心傾印檔案，以及與崩潰相關的清單檔案。

這些檔案可能包含包括以下資料：

- 具體電腦的資訊。例如，硬體、作業系統、網域等等。
- 發生崩潰時記憶體內容的快照。例如，哪些資料來源有重新整理的擷取、哪些資料來源有即時查詢等等。
- 發生崩潰時 Bridge 正在處理的資訊，包括可能用於糾正錯誤的可識別客戶的資訊。例如，誰正在將 Bridge 用於哪個站台，使用者所登入到的用戶端的名稱等等。

有關 Tableau 如何處理敏感資訊的詳情，請參閱 Tableau 網站上的 [Tableau 隱私權政策](https://www.tableau.com/zh-tw/privacy)。

### 設定自動錯誤報告

可以將 Bridge 設定為在以下兩個位置之一自動傳送錯誤報告：在用戶端安裝過程中傳送，或者安裝之後直接在 Bridge 用戶端中傳送。

#### 在用戶端安裝過程中啟用自動錯誤報告選項

在安裝過程中，用於從用戶端中自動傳送錯誤報告的選項預設情況下已選定。但可以移除該選取。

![Tableau Bridge 安裝螢幕，其中包含用於建立桌面捷徑和啟用錯誤報告的選項。](/tableau/current/zh-tw/online/zh-tw/Img/bridge_installer_error_reporting_WOdriver.png)

#### 在用戶端中停用自動錯誤報告選項

如果在安裝過程中決定使用預設設定，而稍後又決定不想允許自動傳送錯誤報告，則可以透過用戶端功能表修改選項。

![提供傳送錯誤報告選項的 Tableau Bridge 設定功能表。](/tableau/current/zh-tw/online/zh-tw/Img/bridge_send_error_reports.png)

## 透過命令列安裝 Bridge

如果您是該電腦的本機管理員，則可以使用命令列安裝 Bridge 用戶端。

### 一般命令列語法

使用命令列執行 Bridge 安裝程式的語法如下：

`tableauBridge<installer_name>.exe /option1 /option2 PROPERTY1 PROPERTY2`

有關語法的一些附註：

- `tableau<installer_name>.exe` 檔案是您要安裝的產品與版本的用戶端安裝程式。
- 這些選項指定安裝過程應如何執行。例如，是否應在安裝時顯示輸出，以及是否應建立記錄檔案。
- 屬性設定指定安裝程式在安裝過程中應進行的設定設定。

#### 範例安裝程式命令

以下範例顯示附帶選項與屬性設定的安裝程式命令：

`TableauBridge-20232.23.0611.2007-x64.exe/quiet /passive ACCEPTEULA=1`

您必須從 .exe 檔案所在的目錄執行命令，或指定電腦上 .exe 檔案位置的完整路徑。不要從網路上的共用目錄中執行安裝程式。而是要將 .exe 檔案下載到要安裝該用戶端的電腦目錄中。

### 安裝程式選項與屬性

您可以為安裝程式在命令列中指定一個或多個選項。

#### 安裝程式選項

有關選項的一些附註： 

- 每個選項都以斜杠 (/) 為前置詞。
- 選項必須放在屬性前面。

<table class="simple-table"><colgroup><col style="width: 25%;"><col></colgroup><tbody><tr><th>選項</th><th>描述</th></tr><tr><td><code>quiet</code></td><td>執行安裝程式時不會顯示訊息（狀態或安裝進度），也無需使用者交互。用戶端在安裝完成後不會啟動。</td></tr><tr><td><code>passive</code></td><td>執行安裝程式並顯示對話方塊以及安裝狀態。不提示使用者輸入內容。用戶端在安裝完成後啟動。</td></tr><tr><td><code>norestart</code></td><td>禁止任何嘗試重新啟動的動作。預設情況下，安裝程式將在重新開機之前提示您，除非在無提示模式下執行安裝程式。</td></tr><tr><td><code>log "<em>logfile.txt</em>"</code></td><td>將安裝資訊記錄到指定的路徑和檔案。指定路徑與檔案名稱，例如 <code>/log "c:\logs\logfile.txt"</code>。預設記錄檔案為系統 <code>%TEMP%</code> 目錄。</td></tr><tr><td><code>repair</code></td><td>執行安裝程式以修復 Bridge 的現有安裝。</td></tr><tr><td><code>h</code></td><td>說明 — 列出安裝程式的選項和屬性。</td></tr></tbody></table>

#### 安裝程式屬性

您還可以為安裝程式在命令列中包括一個或多個屬性。

有關屬性的一些附註：

- 所有這些屬性均可用於用戶端的初始安裝。它們不能用於在初始安裝後更新任何設定。
- 屬性名稱要區分大小寫。
- 等號的兩邊沒有空格。
- 各個屬性集用空格分隔。
- 屬性必須放在選項後面。

<table class="simple-table" style="width: 100%;"><colgroup><col title="1" style="width: 22%;"><col title="2" style="width: 40%;"><col></colgroup><tbody><tr><th>屬性</th><th>描述</th><th>值</th></tr><tr><td><code>ACCEPTEULA</code></td><td>接受使用者授權合約 (EULA)。如果未將此選項設定為 <code>1</code>，則無法使用無提示模式安裝 Bridge。</td><td>1 = 接受 <br>0 = 不接受（預設值）</td></tr><tr><td><code>CRASHDUMP</code></td><td>可以將此選項設定為「1」，透過在用戶端崩潰時自動向 Tableau 傳送錯誤報告來幫助改進 Bridge。有關詳情，請參閱<a href="#error_reports" class="xref">錯誤報告</a>。</td><td>1 = 是（預設值）<br>0 = 否</td></tr><tr><td><code>DESKTOPSHORTCUT</code></td><td>建立桌面捷徑。</td><td>1 = 是（預設值） <br>0 = 否</td></tr><tr><td><code>DRIVERDIR</code></td><td>為資料庫驅動程式指定（除預設目錄之外的）安裝目錄。此選項會建立該目錄並在 HKEY_LOCAL_MACHINE\ 登錄中建立一個項目。驅動程式的預設位置為 C:\Program Files\Tableau\Drivers。</td><td>類似 <code>D:\Drivers</code> 的路徑</td></tr><tr><td><code>INSTALLDIR</code></td><td><p>指定除預設目錄之外的安裝目錄。</p><p>如果為安裝位置指定自訂目錄，並計劃將未來的版本安裝到此相同位置，則需要指定要安裝到其中的具體版本的資料夾。否則就必須先解除安裝以前的版本。</p><p>不支援在同一子目錄中並排安裝多個版本。</p></td><td>類似 <code>D:\Software\Tableau Bridge</code> 等路徑。</td></tr><tr><td><code>SKIPAPPLICATIONLAUNCH</code></td><td>可以將此選項設定為「1」，防止新應用程式在安裝過程完成時自動開啟。此選項適用於手動安裝安裝。此選項不適用於無訊息安裝，因為在使用該選項時 Tableau Bridge 不會自動開啟。</td><td>1 = 是 <br>0 = 否（預設值）</td></tr><tr><td><code>STARTMENUSHORTCUT</code></td><td>在 Windows 的「開始」菜單上建立 Tableau Bridge 條目。</td><td>1 = 是（預設值） <br>0 = 否</td></tr></tbody></table>

## 解除安裝 Bridge

儘管在安裝較新版本時不一定要解除安裝以前版本的 Bridge 用戶端，但如果電腦不再需要 Bridge 2018.2 及更高版本，則可以將其解除安裝。

解除安裝用戶端的主要方法是透過 Windows 控制台完成。

也可以使用以下程序透過命令列解除安裝 Bridge。

1. 以管理員身分開啟命令提示字元。
2. 在 .exe 的安裝位置執行以下命令：
    
    `tableau<installer_name>.exe /uninstall /quiet`