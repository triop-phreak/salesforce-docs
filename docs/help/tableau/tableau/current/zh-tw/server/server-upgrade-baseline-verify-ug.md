---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 37e30b2922141ab1232a94151a890fd495c8396c4d2659db3903ebf24012ce23
title: 確認 Tableau Server 升級
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server/server-upgrade-baseline-verify-ug.md
canonical_url: https://help.tableau.com/current/server/zh-tw/server-upgrade-baseline-verify-ug.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8c58efd022274734c25d80572fcac403d5d4f56cccf976fc6369909b7d0173ab
description: Verify that a Tableau Server upgrade was successful.
---
[跳至主要內容](#main-content)

# 確認 Tableau Server 升級

逐步完成本主題的操作，即可確認伺服器升級是否成功。

## 確認 Tableau 服務程序

使用命令列登入到 TSM 開始驗證程序，並確認 Tableau Server 程序的狀態。

1. 以具有管理員存取權限的使用者身分開啟新的命令提示字元。
    
    有關使用 tsm 命令列的詳情，請參閱[使用 tsm CLI](https://help.tableau.com/current/server/zh-tw/tsm.htm#Using)。
2. 執行以下命令以檢視所有 Tableau Server 程序的狀態：`tsm status -v.`

**如果我在嘗試執行 TSM 命令時出現拒絕存取的錯誤，該怎麼辦？**

驗證您使用的帳戶是否為安裝 Tableau Server 的 Windows 電腦上的「本機系統管理員」群組的成員。

## 確認 TSM 全域設定

在準備升級的過程中，您應該會擷取 TSM Web UI 設定的螢幕截圖。[登入到 Tableau 服務管理員 Web UI](https://help.tableau.com/current/server/zh-tw/sign_in_tsm.htm)，並與螢幕截圖互相比對。

## 啟用訂閱和排程

1. 以 Tableau Server 管理員的身分[登入 Tableau Server 管理區域](https://help.tableau.com/current/server/zh-tw/sign_in_server_admin.htm)。
2. 前往伺服器層級的「排程」頁面：
    
    - 在僅存在單一（預設）站台的 Tableau Server 上按一下左側窗格中的「排程」。
    - 在含有多個站台的 Tableau Server 中，按一下左側窗格頂部下拉式功能表中的「管理所有網站」，然後再按一下「排程」。
3. 在「排程」頁面上按一下「選取全部」。
4. 在「動作」功能表上選取「啟用」，然後在隨之產生的提示中按一下「啟用」。

## 確認使用者存取。

透過使用者帳戶，以 Tableau Desktop 和瀏覽器登入 Tableau Server。

如果 Tableau Server 在組織外部可用，請確認來自網際網路的連線。

如果您的組織支援以行動方式連線至 Tableau Server，請使用行動裝置登入伺服器。

若正在使用 OAuth 並且無法從 Tableau Desktop 進行連線，請確認 `net.properties` 檔案不需要更新。有關詳細資訊，請參閱 [Proxy 自訂](https://help.tableau.com/current/server/zh-tw/server-upgrade-prepare-gather-config.htm#JREProxy)

## 檢視已發佈工作簿

透過使用者帳戶，登入 Tableau Server 並瀏覽已發佈的工作簿。開啟工作簿以便在瀏覽器中檢視

## 確認發佈工作簿和資料來源

使用具有 Creator 授權的帳戶，確認 Web 製作功能可連線資料，且可建立與發佈工作簿和資料來源：

- [在 Web 上連線到資料](https://help.tableau.com/current/pro/desktop/zh-tw/creator_connect.htm)
- [在 Web 上發佈資料來源](https://help.tableau.com/current/pro/desktop/zh-tw/publish_datasource_on_web.htm)
- [將工作簿上傳到 Tableau 站台](https://help.tableau.com/current/pro/desktop/zh-tw/upload.htm)

## 確認 Tableau Prep Builder

如果組織執行 Tableau Prep Builder，請確認您是否可以連接到資料、開啟流程和其他 Prep 工作。請參閱 [Tableau Prep：連線到資料](https://help.tableau.com/current/prep/zh-tw/prep_connect.htm)。

## 確認 Tableau 物件的數量

在準備升級的過程中，您應該記下了部署中有多少專案、工作簿、檢視、資料來源、使用者和群組。請確認所有物件是否仍然存在。

以 Tableau Server 管理員的身分[登入 Tableau Server 管理區域](https://help.tableau.com/current/server/zh-tw/sign_in_server_admin.htm)。

- 確認專案、工作簿、檢視和資料來源的計數
- 確認使用者和群組數量

## 認證 API 功能

如果您的組織已使用 Tableau API 部署或開發內容，請確認這些內容是否可操作。

### REST API

確認 REST API 存取與驗證狀態，方法是執行[入門指南：簡介與設定](https://help.tableau.com/current/api/rest_api/en-us/REST/rest_api_get_started_tutorial_intro.htm)中的範例 cURL：

`curl "https://MY-SERVER/api/3.8/auth/signin" -X POST -d @signin.xml`

signin.xml 的內容：

<tsRequest>
  <personalAccessTokenName="MY\_PAT\_NAME" 
	<credentials name="username" password="password" >
	 <site contentUrl="MarketingSite" />
  </credentials>
</tsRequest>

回應範例：

<tsResponse version-and-namespace-settings>
  <credentials token="12ab34cd56ef78ab90cd12ef34ab56cd">
	<site id="9a8b7c6d-5e4f-3a2b-1c0d-9e8f7a6b5c4d"
	contentUrl="MarketingSite"/>
  </credentials>
</tsResponse>

### 相容性測試

針對其他已開發功能，您可以執行相容性測試來確認 Tableau Server 升級版本可透過現有解決方案正常運作：

- 儀表板擴充功能
- 內嵌 Tableau 的 JavaScript API
- 連接器（Web 資料連接器、Tacos）

前往[升級後的清理](https://help.tableau.com/current/server/zh-tw/server-upgrade-baseline-post-ug-cleanup.htm)。