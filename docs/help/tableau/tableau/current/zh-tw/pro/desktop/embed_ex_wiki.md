---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2287bea626f28c052d936ca18766de0f25dee0fb809f843ce30e4e15307f6bb5
title: 將檢視內嵌 Wiki
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/pro/desktop/embed_ex_wiki.md
canonical_url: https://help.tableau.com/current/pro/desktop/zh-tw/embed_ex_wiki.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 52b2d997110f38a61e176d31772f36c4804fa5cde62f3ef0ac2d18da3e329a42
description: Embed a Tableau view into a wiki page using an iframe tag.
products:
  - Tableau Cloud
  - Tableau Server
---
[跳至主要內容](#main-content)

# 將檢視內嵌 Wiki

只需將檢視放在一個 `<iframe>` 標記內，即可輕鬆將檢視嵌入 Wiki 或其他網頁中。

1. 巡覽到要嵌入檢視的 Wiki 頁面。
2. 編輯頁面，並新增 `<iframe>`，來源是您在檢視上按一下 \[共用\] 時所取得的 URL，再按一下 \[複製連結\]。例如：
    
    <iframe src="http://myserver/views/Date-Time/DateCalcs?:embed=yes&:toolbar=no" 
    width="800" height="600"></iframe>
3. 儲存變更。
    
    如果使用 Tableau Server，並且 Tableau Server 和 wiki 均設定為使用 Active Directory 自動驗證使用者身份，則使用者將會立即看到檢視。否則，使用者將需要登入，然後才能看到檢視。
    
    ![含使用者名稱和密碼欄位的 Tableau 登入頁面。](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/embedded14.png)