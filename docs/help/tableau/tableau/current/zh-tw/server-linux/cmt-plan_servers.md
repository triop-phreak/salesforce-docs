---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3a7a82c4ba679cbd437d9b082f41376cc357012d32efcd38bb93b995a5fda5a6
title: 移轉計劃：站台
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server-linux/cmt-plan_servers.md
canonical_url: https://help.tableau.com/current/server-linux/zh-tw/cmt-plan_servers.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f432952e39cbe5ef6bd24906ae46da897ccec19408f21575ee9b19813e8915d2
description: Sign in to source and destination sites to start a Content Migration Tool migration plan.
products:
  - Tableau Advanced Management
---
[跳至主要內容](#main-content)

# 移轉計劃：站台

在 Tableau Content Migration Tool 中建立移轉計劃的第一步是登入來源和目的地站台。

在「計劃」階段的 Sites 區段，登入來源和目的地站台。您使用的使用者認證的權限管理您在建立移轉計劃時看到的站台和專案。您只能移轉使用者具有存取權限的內容。

![在 Tableau 中選取來源和目的地連線的雙面板介面。](/tableau/current/zh-tw/server-linux/zh-tw/Img/cmt-plan-servers.png)

## 所需的權限和授權

用於登入來源和目的地站台的使用者帳戶必須具有 Explorer 角色或更高角色，以及要移轉之內容的下列權限：

- 檢視
- 下載工作簿/儲存副本
- 選用：管理員（選取工作簿、存取使用者清單）

來源站台和目的地站台都必須具有 Advanced Management 容量。有關詳情，請參閱[关于 Tableau Server 中的 Tableau Advanced Management](https://help.tableau.com/current/server-linux/zh-tw/itm_intro.htm) 。

## 步驟 1：來源

這是移轉的起點。登入 Tableau Server ，然後選取您作為來源使用的_站台_。站台是在 Tableau 中建立的工作簿、資料和使用者清單的獨立定址接收器，用以分組已選取使用者的相關內容。一次只將內容移轉到一個站台。

### 登入到來源站台

使用以下步驟登入 Tableau Cloud 或 Tableau Server。有關使用單一登入與配備 MFA 的 Tableau 登入 Tableau Cloud 的更多資訊，請參閱 [登入 Tableau Cloud](https://help.tableau.com/current/online/zh-tw/to_signin.htm)。

1. 按一下登入 Tableau。
2. 在「選取連線」對話視窗中，選取已儲存的連線並按一下「繼續」。
    
    ![Tableau Cloud 的連線選取介面，其中包含編輯連線的選項。](/tableau/current/zh-tw/server-linux/zh-tw/Img/cmt-plan-select-server.png)
    
    如果沒有可用的連線，按一下新增或編輯已儲存的連線以新增新連線。有關詳情，請參閱 [已儲存連線](#saved-connections)。
3. 輸入您的使用者稱和密碼，然後按一下「登入」。
    
    如果伺服器設定為 SAML 或單一登入，您將被重新導向身分識別提供者的登入頁面來完成驗證流程。
4. 選取要使用的站台。
    
    ![站台選取介面，其中包含搜尋欄位和可用站台清單。](/tableau/current/zh-tw/server-linux/zh-tw/Img/cmt-plan-servers-source-sites.png)

要變更來源伺服器或更新站台選取，按一下選取不同來源。

## 步驟 2：目的地

在目的地伺服器中（要向其移轉內容的伺服器）重複執行伺服器登入流程。

若在同一 Tableau 站台上的兩個專案之間移轉工作簿，則用於來源和目的地站台的登入認證完全相同（包括伺服器 URL 和站台名稱）。

## 已儲存的連線

可使用已儲存連線，透過建立可重複使用的連線來快速登入到來源和目的地站台。新增已儲存的連線時，必須為您的站台指定慣用登入方法。

自 2021.2 起， Content Migration Tool 支援以下登入方法：

- **個人存取權杖：**允許使用者建立長時間存在的身份驗證權杖，以提高移轉計劃的安全性、稽核和自動化。使用者可使用個人存取權杖登入 Content Migration Tool 而無須互動式登入。有關詳情，請參閱[個人存取權杖](https://help.tableau.com/current/server-linux/zh-tw/security_personal_access_tokens.htm)。
- **以瀏覽器登入：**使用者輸入憑證並通過內嵌 Web 瀏覽器完成身份驗證。此選項可能類似於您通常對 Tableau 進行身分驗證的方式。
- **使用者名稱和密碼登入：**使用者透過 Content Migration Tool 而不是內嵌瀏覽器視窗進行身分驗證。此選項使用 Tableau REST API 將憑證傳送。可以使用使用者名稱和密碼登入以驗證移轉在版本 2020.3 之前建立的計劃，並對阻礙使用瀏覽器登入的問題進行疑難排解。

### 新增或編輯已儲存的連線

指向 Add or edit saved connections 的連結會顯示在 Content Migration Tool 最下方，並在登入來源和目的地站台時顯示。按一下此連結將開啟 Manage Tableau Connections 視窗。

![Tableau 連線管理視窗，其中包含個人存取權杖、基於瀏覽器的登入以及使用者名稱和密碼登入選項。](/tableau/current/zh-tw/server-linux/zh-tw/Img/cmt-plan-connections.png)

使用以下步驟新增儲存的連線：

1. 在「管理 Tableau 連線」視窗中，按一下「新增連線」，或選取現有連線進行變更。
2. 輸入「連線名稱」（用於描述伺服器的名稱）和伺服器 URL 。
    
    如果不含伺服器 URL 的首碼，則 Content Migration Tool 將使用 `http://`。
3. 選擇連線的登入方法。
    
    如果使用個人存取權杖，請參閱 [使用個人存取權杖新增已儲存的連線](#add-saved-connections-with-personal-access-tokens)。
4. 按一下「儲存」。

建立已儲存的連線後，下次登入來源和目的地站台時，它會列在「選取連線」視窗中。

### 使用個人存取權杖新增已儲存的連線

以個人存取權杖新增已儲存連線需要比其他登入方法更多的資訊。需要在來源和目的地站台上新建立個人存取權杖才能開始。個人存取權杖不應在應用程式之間共用。有關詳情，請參閱[個人存取權杖](https://help.tableau.com/current/server-linux/zh-tw/security_personal_access_tokens.htm)。

建立個人存取權杖

1. 在 Web 瀏覽器中登入您的 Tableau 站台。
2. 在頁面頂端，按一下個人資料影像或姓名首字母縮寫，然後選取「我的帳戶設定」。
3. 在「個人存取權杖」下，在「權杖名稱」欄位中輸入權杖的描述性名稱，然後按一下「建立新權杖」。
4. 在產生的視窗中，按一下「複製到剪貼簿」，然後關閉視窗。
5. 將權杖密碼貼到檔案中。將檔案存放在安全的位置。

新增個人存取權杖

1. 在 Content Migration Tool 中，按一下新增或編輯已儲存的連線。
2. 在「管理 Tableau 連線」視窗中，輸入「連線名稱」和「伺服器 URL」。
    
    如果要連線到 Tableau Cloud，則必須輸入站台的完整 pod URL。例如，`https://10ay.online.tableau.com`。登入 Tableau Cloud 後，會在站台 URL 的第一部分顯示 pod。
3. 輸入上一區段中建立個人存取權杖時獲得的個人存取權杖名稱和個人存取權杖密碼。
4. 在站台名稱欄位中，輸入出現在 URL 中的站台名稱，不帶空格。這與友好站台名稱不同。例如，「Site A」在瀏覽器 URL 中將是「sitea」。
5. 按一下「儲存」。

## 步驟 3：繼續執行下一步

成功登入來源與目的地站台後，按一下 Next 繼續前往規劃階段的[移轉計劃：來源專案](https://help.tableau.com/current/server-linux/zh-tw/cmt-plan_source_projects.htm)區段。

## 誰可以執行此動作

具有 Explorer 角色或更高等級角色的 Tableau 站台使用者。若要移轉內容，您必須在來源站台上擁有工作簿的**檢視**和**下載/儲存複本**功能，並在目標站台上擁有目標專案的**檢視**和**發佈**功能。有關詳情，請參閱[權限](https://help.tableau.com/current/server-linux/zh-tw/permissions.htm)。