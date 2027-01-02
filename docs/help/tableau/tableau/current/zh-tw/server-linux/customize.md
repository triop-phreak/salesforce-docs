---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3c742b3dff6c1314da13300227c56ed9d9903a167dbaaa017eb1ddbb34308676
title: 自訂您的伺服器
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server-linux/customize.md
canonical_url: https://help.tableau.com/current/server-linux/zh-tw/customize.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 89bd99bbd7c170f0a368d4fca467fe552a7ffb0823d82039a4dbcca80b95727d
description: Customize Tableau Server web pages with your company name, logos, language, and locale.
---
[跳至主要內容](#main-content)

# 自訂您的伺服器

您可以自訂 Tableau Server 網頁使其個人化以符合自己公司或群組的需要。可以執行以下自訂操作：

- 變更出現在瀏覽器索引標籤、工具提示和訊息中的伺服器名稱。
- 變更 Web 環境中顯示的標誌。
    
    有關詳情，請參閱 [tsm customize](https://help.tableau.com/current/server-linux/zh-tw/cli_customize.htm)。
- 設定用於 Web 環境的語言和用於檢視的地區設定。請參閱 [Tableau Server 的語言和地區設定](https://help.tableau.com/current/server-linux/zh-tw/lang_intro.htm)。
- 在 Tableau Server 和連線到 Tableau Server 的用戶端電腦上安裝自訂字體。請參閱[在 Tableau Server 中使用自訂字型](https://help.tableau.com/current/server-linux/zh-tw/customize_fonts.htm)。
- 在伺服器登入頁面中新增自訂附註。「登入」設定可讓您新增文字。您可以選擇性新增 URL 以使文字成為連結。如果使用者收到錯誤登入，也會顯示此附註。
    
    自訂附註不會顯示在 Tableau Mobile 上。如果已為 Tableau Server 設定 [身分識別集區](https://help.tableau.com/current/server-linux/zh-tw/identity_pools.htm)，則會在 Tableau Server 登陸頁面的所有登入選項下方以及您的初始集區（已設定 TSM）使用者輸入其實一直名稱與密碼的頁面中顯示「登入自訂」說明。
    
    要設定自訂附註，請登入 Tableau Server 上的網站。在左側瀏覽窗格中，從下拉式網站清單中選取管理所有網站。選擇設定，然後將訊息添加至登入自訂功能。
    
    有關詳情，請參閱[伺服器設定（常規與自訂）](https://help.tableau.com/current/server-linux/zh-tw/maintenance_set.htm#SignInCustom)。
- 將自訂訊息新增到首頁上的歡迎橫幅，所有伺服器使用者均可看見。自訂訊息最多可包含 240 個字元的文字和超連結以及一個分段。管理員也可以停用伺服器的預設 Tableau 歡迎橫幅。
    
    要設定自訂歡迎橫幅，請登入 Tableau Server 上的網站。在左側巡覽窗格中，從下拉網站清單中選取「管理所有網站」。選取「設定」，然後巡覽至「自訂」頁面。

管理員和專案主管還可以在縮圖檢視中新增專案影像。有關詳情，請參閱[新增專案影像](https://help.tableau.com/current/server-linux/zh-tw/custom_projectimage.htm)。

## 此區段的其他文章