---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: cda42f7f64dd0c6923e51c3bf0e9a1980d30f779114d8c98fac5b85da1ccf0a9
title: 安裝 TSM
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server/setup.md
canonical_url: https://help.tableau.com/current/server/zh-tw/setup.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5c5a112f4024b652198b5ae225c622921189803f3c391d1ccd93a6fe6537a418
description: Install Tableau Services Manager (TSM) and Tableau Server.
---
[跳至主要內容](#main-content)

# 安裝 TSM

本主題會引導您完成安裝 Tableau Server Tableau Services Manager (TSM) 的程序。

**重要資訊：**請不要在生產環境中安裝 Tableau Server 的測試版。並且，您決不應使用測試版的備份來還原生產 Tableau Server 安裝。

## 必要條件

在繼續之前，請檢視[安裝之前...](https://help.tableau.com/current/server/zh-tw/requ.htm)主題。

## 執行安裝程式

下載 Tableau Server 安裝檔案後，請按照下面的步驟安裝伺服器。

**重要資訊：**請不要在生產環境中安裝 Tableau Server 的測試版。並且，您決不應使用測試版的備份來還原生產 Tableau Server 安裝。

1. 以具有要在其中安裝 Tableau Server 的電腦的管理員存取權限之使用者身份登入，再按兩下此安裝檔案。
2. 按照螢幕指示完成安裝並安裝應用程式。
    
    ![安裝程式中允許變更檔案路徑的圖像](/tableau/current/zh-tw/server/zh-tw/Img/tsm-install-path.png)
    
    預設安裝路徑為 `C:\Program Files\Tableau\Tableau Server\<version>`。安裝程式會顯示不含版本的安裝路徑，如下所示：`C:\Program Files\Tableau\Tableau Server`。您可以透過瀏覽到或鍵入新路徑來選取其他位置，包括其他磁碟機。請注意，如果您瀏覽至某個位置，安裝程式會將 `\Tableau Server` 附加到路徑的結尾處。如果這不是您需要的位置，可以將其移除。
    
    如果要從 Tableau Server 2018.1 版或更早版本升級，且 Tableau 已安裝至非預設位置，您需要指定現有版本的位置。升級步驟因目標版本和安裝位置而異。有關如何選擇升級步驟的資訊，請參閱[升級 Tableau Server 概觀](https://help.tableau.com/current/server/zh-tw/upgrade.htm)。
    
    **附註：**如果 Windows Defender 防火牆提示，請按一下「允許存取」。您可能需要執行此操作多次才能完成安裝。
3. 按一下「下一步」。
    
    ![安裝程式中允許變更安裝類型的圖像](/tableau/current/zh-tw/server/zh-tw/Img/tsm-install-type.png)
    
    在伺服器安裝類型頁面上，可以指定是安裝伺服器安裝的第一個節點，還是安裝多節點安裝中的其他節點。除非要安裝多節點 Tableau Server，否則不需要變更此預設（建立新的 Tableau Server 安裝）。如果要安裝多節點 Tableau Server，請參閱[安裝和設定附加節點](https://help.tableau.com/current/server/zh-tw/install_additional_nodes.htm)。
4. 按一下「下一步」。
    
    **重要資訊：** 從 2025.1.0 版本開始，此畫面不再顯示。預設使用 ATR 服務。如果要使用舊版授權服務，必須使用命令行安裝 Tableau Server `ACTIVATIONSERVICE` 開關指定非預設選項。有關詳情，請參閱[Tableau Server 的安裝開關和屬性](https://help.tableau.com/current/server/zh-tw/silent_installer_flags.htm)
    
    ![安裝程式中允許變更安裝類型的圖像](/tableau/current/zh-tw/server/zh-tw/Img/tsm-install-activation-type.png)
    
    在「產品啟用類型」頁面上，選取是否要使用 Tableau 執行授權 (ATR) 服務來啟用 Tableau Server（預設），然後按一下「安裝」。有關 Tableau 執行授權 (ATR) 服務的詳細資訊，請參閱[使用執行授權 (ATR) 服務啟用 Tableau Server](https://help.tableau.com/current/server/zh-tw/atr_service.htm)。
5. 安裝完成後，按一下「完成」。安裝程式隨後將在安裝 Tableau Server 的電腦上開啟 TSM 設定網頁。
    
    如果需要支援非「Latin-1」字元集，請透過「控制台」>「區域和語言選項」來安裝 Windows 語言套件。初始伺服器以及任何附加節點上都需要安裝語言套件。

### 安裝 Tableau Server

1. 以具有要在其中安裝 Tableau Server 的電腦的管理員存取權限之使用者身分開啟命令提示字元。
2. 從 [Tableau Server 下載](https://www.tableau.com/zh-tw/support/releases/server/)頁面下載安裝程式。
3. 巡覽到您在其中複製了安裝程式的目錄。
4. 在命令列中使用`/silent flag` 執行安裝程式（在無人看管的情況下無訊息執行，沒有 UI 提示），`ACCEPTEULA` （接受使用者授權合約），及`ACTIVATIONSERVICE`（使用伺服器 ATR 激活Tableau Server） 屬性：
    
    TableauServer-64bit-<version>.exe /silent ACCEPTEULA=1 ACTIVATIONSERVICE="1"
    
    **附註：** 您可以在 CLI 安裝時指定多個不同的安裝選項，例如，變更安裝並記錄路徑或指定 TSM 控制器連接埠。有關您可以在 CLI 安裝期間指定的完整開關清單，請參閱 [Tableau Server 的安裝開關和屬性](https://help.tableau.com/current/server/zh-tw/silent_installer_flags.htm)。
5. 關閉命令視窗並開啟新的命令，然後確認 TSM 已安裝並執行：
    
    tsm status -v
    
    狀態將為 `STOPPED` ，但特定於 tsm 的處理序將執行：
    
    node1: localhost
    Status: STOPPED
    'Tableau Server Coordination Service 0' is running.
    'Tableau Server Administration Agent 0' is running.
    'Tableau Server Administration Controller 0' is running.
    'Tableau Server License Manager 0' is running.
    'Tableau Server Client File Service 0' is running.

### 將 Tableau Server 設定為使用正向 Proxy

如果您的組織使用正向 Proxy 解決方案來存取 Internet，請將 Tableau Server 設定為使用 Proxy 伺服器。Tableau Server 必須存取 Internet 來獲取地圖資料和實現預設授權功能。

我們建議在此安裝過程的此階段將 Tableau Server 設定為使用正向 Proxy 解決方案。請參閱[配置 Windows 版 Tableau Server 以使用正向 Proxy](https://help.tableau.com/current/server/zh-tw/proxy.htm#Configure4-win-forward-proxy)。

## 後續步驟

- [啟用並註冊 Tableau Server](https://help.tableau.com/current/server/zh-tw/activate.htm)