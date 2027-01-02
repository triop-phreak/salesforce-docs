---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 08ead7addf48e60fac6a588896e469e734ff40fdf739461786bb5f626d8659e7
title: 關於 Bridge 用戶端
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/online/to_bridge_client.md
canonical_url: https://help.tableau.com/current/online/zh-tw/to_bridge_client.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 844cc50317303a08420038e61ac868bd9c28c55037c322b907f6d980e07a299e
description: Understand the Tableau Bridge client and its requirements for Windows and Linux.
products:
  - Tableau Cloud
---
[跳至主要內容](#main-content)

# 關於 Bridge 用戶端

本主題將介紹 Bridge 用戶端以及執行和使用該用戶端的要求。在大多數情況下，網站管理員負責安裝和管理該用戶端。

**附註**：在 Tableau Cloud 版本的 2025.2（2025 年夏季）版本中新增對用於 OAuth 連線的一次性重新整理權杖（有時稱為一次性使用重新整理權杖、滾動重新整理權杖或重新整理權杖輪換）的支援，並在 2025.3 版本的 Tableau Server 中新增（如果資料來源提供程式的 IDP 支援）。與 Tableau Cloud 的 Tableau Bridge 連線尚不支援這些功能。若對連線使用外部 OAuth 設定，請參閱 GitHub 中的 [OAuth 設定和使用文件](https://tableau.github.io/connector-plugin-sdk/docs/oauth "OAuth 設定文件")，以瞭解更多資訊。

## Linux 和 Windows 用戶端概觀

- 啟用 Tableau Cloud 與私人網路資料之間的連線需要 Bridge 用戶端。
- 必須為該站台啟用已連線用戶端選項，以便 Tableau Bridge 用戶端可以執行無人作業。若已啟用，還支援使用 Tableau 驗證的多重要素驗證。
- 用戶端工作階段由重新整理權杖管理，重新整理權杖是從 Bridge 用戶端成功登入 Tableau Cloud 後產生。如果重新整理權杖在 14 天內未使用就會過期。重新整理權杖過期後，則需要重新的歸入 Tableau Cloud。如果定期使用重新整理權杖，其有效期取決於站台的啟動時間。使用 2023 年 6 月 (Tableau 2023.2) 或更高版本啟動的站台產生的重新整理權杖將在 180 天後過期。所有其他站台上產生的重新整理權杖將在一年後過期。
- 如果是 Windows，一台電腦只能安裝一個用戶端。如果是 Linux，叢集中的每個容器只能安裝一個用戶端。
- 必須在執行用戶端的電腦上安裝相應的資料庫驅動程式。
- 如果是擷取連線，從用戶端登入 Tableau Cloud 的使用者必須具有 Creator、Explorer（可發佈）角色，或兩種類型的站台管理員角色之一︰站台管理員 Creator 或站台管理員 Explorer。若使用者不是網站管理員，則其必須為內容擁有者。
- 如果是即時連線，從用戶端登入 Tableau Cloud 的使用者必須擁有兩種類型的站台管理員角色之一︰站台管理員 Creator 或站台管理員 Explorer。
- 若要維護即時連線，Tableau 內容連線到的資料庫_無法_從公用網際網路存取。

### 關於 Linux Bridge 用戶端

您可以在 Linux 上的容器內部署 Tableau Bridge 用戶端。要在 Linux 上使用 Bridge，則必須建立自訂 Docker 映像，安裝 RPM 套件，然後在容器映像內部執行 Bridge。請參閱[為容器安裝針對 Linux 的 Bridge](https://help.tableau.com/current/online/zh-tw/to_bridge_linux_install.htm)。

### 關於 Windows Bridge 用戶端

當該用戶端執行時，可從安裝用戶端的電腦上的 Windows 系統匣存取該用戶端。

![Tableau Bridge 與線上資料來源的連線。](/tableau/current/zh-tw/online/zh-tw/Img/bridge_client_overview.png)

用戶端由以下部分組成︰

1. **用戶端名稱**，也是安裝用戶端的電腦的名稱。
2. **連線狀態**表示用戶端是否已連線至 Tableau Cloud。
3. **站台**︰用戶端註冊的 Tableau Cloud 站台。
4. **設定功能表**，其中包含停用錯誤報告和從網站取消連結該用戶端的選項。
5. **資料來源**︰預設情況下，此區域會顯示用戶端正在整個網站中進行負載平衡（或集區化）的即時查詢清單。此清單還可以包含已指派給使用 Bridge（舊版）排程的特定用戶端的資料來源。
    
    **附註：**此清單不顯示使用 Bridge 排程進行重新整理的資料來源或虛擬連線。要查看使用 Bridge 重新整理排程進行重新整理的資料來源或虛擬連線，請前往「作業」頁面並在「Bridge 重新整理」上進行篩選。
6. **集區狀態**︰顯示資料來源是否為用戶端集區的一部分。
    - 即時︰即時狀態表示資料來源具有即時連線，並且為用戶端集區的一部分。**附註：**此清單中不顯示具有即時連線的虛擬連線。
    - 空白︰空白狀態表示用戶端不是集區的一部分。這是因為資料來源正在使用 Bridge（舊版）排程。
7. **舊版選項：**這些選項會在游標暫留時顯示，可編輯或檢視連線資訊，前往排程，並在暫留時為使用 Bridge（舊版）排程的資料來源手動執行重新整理。
8. **用戶端模式**表示用戶端是否正在作為 Windows 應用程式或服務執行。有關詳情，請參閱下面的部分。

### 擷取連線的 Windows 要求

- 要重新整理擷取，用戶端可以作為 Windows 服務或應用程式執行。
- 如果用戶端設定為作為應用程式執行，則僅當電腦開機並且 Windows 使用者登入並執行 Bridge 時，它才會完成重新整理。
    
    若電腦已關閉、使用者登出 Windows 或者使用者結束用戶端，則用戶端上（透過集區或手動方式）執行的資料來源或虛擬連線的更新將無法到達 Tableau Cloud，並且資料來源不會重新整理，直到使用者再次登入。在此期間，內容擁有者將收到來自 Tableau Cloud 的重新整理失敗的通知電子郵件。有關詳情，請參閱[停止透過 Bridge 讓資料保持在最新狀態](https://help.tableau.com/current/online/zh-tw/to_sync_signout_unlink.htm)。
- 為了確保基於檔案的資料來源的重新整理作業在沒有任何問題的情況下完成，設定為以服務模式執行的用戶端必須引用來源檔案的完整 UNC 路徑，而不是對應的磁碟機路徑。例如，使用「\\\\filesrv\\Data\\file.csv」而不是「C:\\Data\\file.csv」。
    
    對於設定為以應用程式模式執行的用戶端，我們強烈建議用戶端也引用完整 UNC 路徑。有關詳情，請參閱[變更資料來源的檔案路徑](https://help.tableau.com/current/online/zh-tw/to_sync_client_settings.htm#file-path)。

### 即時連線的 Windows 要求

- 要執行即時查詢，用戶端可以作為 Windows 服務或應用程式執行。

- 每個 Tableau Cloud 站台都可以有多個維護即時連線的用戶端。也可以使用這些用戶端來重新整理擷取。
- 如果用戶端設定為以應用程式模式執行，則僅當電腦開機並且 Windows 使用者登入並執行 Bridge 時，才會執行即時查詢。
    
    若電腦已關閉、使用者登出 Windows 或者使用者結束用戶端，則資料來源或虛擬連線的更新將無法到達 Tableau Cloud，並且內容無法保持為最新狀態。

### 應用程式模式與服務模式

用戶端能夠以下列兩種模式之一執行：應用程式或服務。

用戶端可以執行的模式取決於它執行時所使用的 Windows 使用者帳戶、用戶端註冊的 Tableau Cloud 站台設定、以及一般資料的新鮮度需求。

- **應用程式：**當用戶端設定為以應用程式模式執行時，它會作為 Windows _應用程式_執行。
    
    在此模式下，當專門的使用者登入到 Windows 時，用戶端可加快對連線到私人網路資料的內容進行即時查詢和排程重新整理。如果專門的使用者登出 Windows，則用戶端無法維護即時查詢和按排程重新整理擷取。
- **服務：**當用戶端設定為以服務模式執行時，它會作為 Windows _服務_執行。
    
    在此模式中，即使使用者登出 Windows，用戶端也會持續執行。要求 Windows 使用者帳戶必須是電腦上本機管理員群組的成員才能在服務模式執行用戶端。該帳戶還必須能夠以使用者身份登入並緩存憑據。建議負載平衡即時查詢和排程重新整理的集區用戶端使用此模式。服務模式為預設模式。

模式準則

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col style="width: 33%;" class="TableStyle-Basic-Border-Column-Column1"><col style="width: 33%;" class="TableStyle-Basic-Border-Column-Column1"><col style="width: 33%;" class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">包含已排程重新整理的擷取連線</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="font-weight: bold;">即時連線</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">應用程式模式</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" colspan="2"><ul><li colspan="2">快速設定並驗證用戶端是否使內容保持最新。</li><li colspan="2">對用戶端何時執行資料新鮮度工作有更多控制權限。</li><li colspan="2">不要求使用者是電腦上的本機管理員。</li><li colspan="2">要求使用者登入到 Windows。</li></ul></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;" rowspan="2">服務模式</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" colspan="2"><ul><li>設定用戶端 — 只要電腦必須重新啟動，用戶端自動重新連線至 <span class="mc-variable Variables.TabsProductOnline variable">Tableau Cloud</span>。</li><li>要求 Windows 使用者帳戶必須是電腦上本機管理員群組的成員。此外，若要重新整理檔案型的資料來源，帳戶必須擁有託管資料網路共用磁碟機的網域存取權限。</li><li>不要求使用者登入到 Windows。</li></ul></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><p>建議對重新整理進行負載平衡。有關詳情，請參閱<a href="https://help.tableau.com/current/online/zh-tw/to_enable_bridge_live_connections.htm" class="xref">設定集區</a>。</p></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1"><p>推薦用於對即時查詢進行負載平衡。有關詳情，請參閱<a href="https://help.tableau.com/current/online/zh-tw/to_enable_bridge_live_connections.htm" class="xref">設定集區</a>。</p></td></tr></tbody></table>

### Windows 用戶端要求

為了執行和使用用戶端，必須滿足一組特定的要求以及資料新鮮度工作獨有的一些其他要求。

### 核心要求

- Microsoft Windows 10 或更高版本（64 位元）
- Windows Server 2016、Windows Server 2019、Windows Server 2022
    
    **附註**：目前尚不支援 Windows Server 2025。有關詳細資訊，請參閱產品 Knowledge 文章 [Tableau Server 與 Windows Server 2025 不相容](https://help.salesforce.com/s/articleView?id=004811287&type=1)。
- Tableau 建議在防火牆後的專用電腦中安裝 Bridge 用戶端。
- 執行該用戶端的電腦必須位於相同的 Windows 網域中，且可以存取資料來源或虛擬連線中指定的基礎資料庫。
- 電腦和 Windows 使用者帳戶都必須有權存取資料來源或虛擬連線中指定的基礎資料。
- Tableau Cloud 的_已連線用戶端_選項必須保持啟用狀態，以便用戶端在無人參與的情況下執行，並且若已啟用，則支援對 Tableau 驗證進行多因素驗證。有關已連線用戶端選項的詳細資訊，請參閱[Tableau Bridge 的連線用戶端要求](https://help.tableau.com/current/online/zh-tw/to_connected_clients.htm#bridge)。

有關詳情，請參閱[共用容量](https://help.tableau.com/current/online/zh-tw/to_bridge_scale.htm#Pooling)。

### 服務模式的其他要求

- 若要以**「服務」**模式執行用戶端，執行 Bridge 的 Windows 使用者帳戶必須是電腦上本機管理員群組成員之一。使用者不需要登入到 Windows，但電腦必須開機並執行 Windows。
- 以「服務」模式使用用戶端並連線至網路共用磁碟機中託管的檔案資料時，必須要求帳戶擁有網路共用磁碟機的網域權限。

## 修復以服務模式執行的用戶端

有時，某些原因會導致內容連線無法正常工作。發生這種情況時會出現通知，並且通知通常會提供相關資訊，引導您找到問題的原因。但是，如果 Tableau Cloud 無法在通知中提供故障排查資訊，並且您以服務模式執行 Tableau Bridge，則可以使用 Repair 命令嘗試重設連線。

為了幫助修復以服務模式執行的用戶端，請在 Windows 系統匣中，以右鍵按一下「Bridge」圖示並選取「修復」。這將停止並重新啟動服務，已足以解決該問題。

## 暫存檔案

Bridge 臨時檔案位於 `C:\Users\<username>\AppData\Local\Temp` 資料夾。

連線至 Tableau Cloud 時或關閉用戶端後，臨時檔案會定期刪除。

- 重新整理後，`TEMP_*` 檔案將會移除。
- Bridge 用戶端關閉後，`hyper_` 檔案將會被刪除。
- 由於系統需求，TableauTemp 資料夾不會被移除。

`cleanUpTempDirOnStartUp` 用戶端設定決定是否在 Bridge 用戶端啟動時移除臨時檔案。設定為 false 時，不會移除暫存檔案。