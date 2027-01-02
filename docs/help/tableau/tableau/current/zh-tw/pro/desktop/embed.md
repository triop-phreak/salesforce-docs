---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4832a3809f097412fb41343609298a103724f0f91c603c3d70d1fb1887a9d451
title: 將檢視內嵌網頁
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/pro/desktop/embed.md
canonical_url: https://help.tableau.com/current/pro/desktop/zh-tw/embed.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 05b26c87b5dfab5b0b19060f70bde82997f6cedd59cc4cc883799b3a72fc94c6
description: Copy the embed code to embed Tableau views into webpages.
products:
  - Tableau Cloud
  - Tableau Server
---
[跳至主要內容](#main-content)

# 將檢視內嵌網頁

> [!TIP]
> 
> Tableau Server 2022.3 及更高版本和 Tableau Cloud 的內嵌程式碼已變更為使用內嵌 API v3。本主題包含有關開始內嵌的基本資訊。有關內嵌 Tableau 檢視的全面指南，請參閱[Tableau 內嵌 API 說明](https://help.tableau.com/current/api/embedding_api/zh-tw/index.html)。有關從舊版本內嵌 API 切換的資訊，請參閱[從內嵌 JSAPI v1 或 v2 移轉到內嵌 API v3](https://github.com/tableau/embedding-api-v3-guide/blob/main/README.md) 。

您可以將互動式 Tableau 檢視內嵌到網頁、部落格、wiki 頁面、Web 應用程式和 Intranet 入口網站中。內嵌檢視會隨著基礎資料的變化或工作簿在 Tableau Server 或 Tableau Cloud 上的更新而更新。

內嵌檢視遵守 Tableau Server 和 Tableau Cloud 上使用的相同授權和權限限制。若要檢視嵌入在網頁中的 Tableau 檢視，存取檢視的使用者也必須在要內嵌的 Tableau 站台上具有帳戶。有關詳情，請參閱[驗證和內嵌檢視](https://help.tableau.com/current/api/embedding_api/zh-tw/docs/embedding_api_auth.html)。

帳戶限制的例外是您的組織在 Tableau Server 上使用基於核心的授權和訪客帳戶。這樣，人員無須登入到伺服器即可檢視嵌入在網頁中的 Tableau 檢視並與其進行交互。請與 Tableau 管理員聯絡，以瞭解是否為 Tableau 站台啟用了來賓使用者。

**附註：**Tableau 管理員可以限制允許嵌入或完全停用嵌入的站台。如果未載入您的嵌入檢視，請與您的管理員聯繫以確保您嵌入它的站台在嵌入允許列表中。更多資訊請參閱[用於內嵌的 Tableau 站台設定](https://help.tableau.com/current/api/embedding_api/zh-tw/docs/embedding_api_site.html)。

## 複製內嵌程式碼

內嵌檢視的最簡易的方法是複製 Tableau Server 或 Tableau Cloud 提供的內嵌伺服器程式碼。可以從檢視上的共用對話方塊存取此程式碼。

1. 開啟檢視後，在工具列中按一下「共用」按鈕。
    
    ![檢視工具列](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/shareview_menu.png)
2. 按一下複製內嵌代碼，然後將代碼貼上到網頁中。要自訂內嵌檢視，請使用 [Tableau 內嵌 API](https://help.tableau.com/current/api/embedding_api/zh-tw/index.html) 中記錄的選項。
    
    ![Cope r](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/share_embed_code.png)

## 使用內嵌 API

要修改從共用對話方塊複製的基本內嵌程式碼，或建立自訂內嵌式應用程式，請使用 [Tableau 內嵌 API](https://help.tableau.com/current/api/embedding_api/zh-tw/index.html) 。可以使用 API 為內嵌內容啟用單一登入 (SSO)，並使用 Tableau 已連線應用程式自訂和控制使用者對資料的存取、控制工具列選項、套用篩選器、觸發事件動作、啟用內嵌 Web 製作等。