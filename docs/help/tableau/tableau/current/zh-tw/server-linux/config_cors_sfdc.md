---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7772ff9034daad6bf15cc6bf3fcead9fc923d55f61f980f396e559c5c2d30262
title: 在 Salesforce.com 中為 Tableau Server 中的 Einstein Discover 整合設定 CORS
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server-linux/config_cors_sfdc.md
canonical_url: https://help.tableau.com/current/server-linux/zh-tw/config_cors_sfdc.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ee669e81a93438476ec26fe3a266a005de22d8b2d64abd796ecc801e19546f58
description: Configure CORS in Salesforce to enable the Einstein Discovery integration in Tableau Cloud.
---
[跳至主要內容](#main-content)

# 在 Salesforce.com 中為 Tableau Server 中的 Einstein Discover 整合設定 CORS

在版本 2021.1.0 中，已新增將 Einstein Discovery 預測整合到 Tableau 儀表板中的功能。可以使用 Einstein Discovery Analytics 儀表板擴充功能執行此操作。執行此操作的先決條件是，是在託管 Tableau CRM 的 Salesforce 組織中設定跨原始來源資源共用 (CORS)，並包括將要使用的模型和預測。

此過程說明了 Salesforce.com 組織中的管理員如何進行此設定。可以在 Salesforce 文件[設定跨原始來源資源共用 (CORS)](https://help.salesforce.com/s/articleView?id=sf.extend_code_cors.htm&type=5) 中找到有關 CORS 的更多內容。

## 為 Einstein Discovery 設定 CORS。

**附註：**此程序會記錄 Salesforce Lightning 中的流程。若使用的是傳統介面，則巡覽可能會有所不同，但設定相同。

1. 登入您的 Salesforce.com 開發人員帳戶，按一下右上方您的使用者名，然後選取 \[設定\] 。
    
    ![含「設定」工具提示的齒輪圖示。](/tableau/current/zh-tw/server-linux/zh-tw/Img/config_oauth_einstein_cxapp_setup.png)
2. 在左側巡覽欄中，搜尋「cors」，然後選取 CORS。
    
    ![輸入「CORS」作為搜尋字詞的搜尋欄位，並顯示「CORS」搜尋結果。](/tableau/current/zh-tw/server-linux/zh-tw/Img/config_cors_einstein_search.png)
3. 在 CORS 中的已允許來源清單區段中，按一下新建。
    
    ![CORS 設定視窗，顯示允許的來源列表，並且遊標懸停在「新建」按鈕上。](/tableau/current/zh-tw/server-linux/zh-tw/Img/config_cors_einstein_new.png)
4. 在 CORS 已允許來源清單編輯中，輸入 Tableau Server 的 URL，以「https://」開頭。
    
    ![CORS 設定視窗，其中輸入了原始 URL 模式，並且遊標懸停在「儲存」按鈕上。](/tableau/current/zh-tw/server-linux/zh-tw/Img/config_cors_einstein_allow_list.png)
    
    有關 URL 模式的更多資訊，請參閱 Salesforce 開發人員文件 [https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/extend\_code\_cors.htm](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/extend_code_cors.htm)
5. 按一下「儲存」。