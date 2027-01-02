---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: dbac2482e7ca7d039586ebd6e8599a4b243cfc26a257429a58bcf8f9e65b461c
title: 將檢視內嵌 Wiki
collection: tableau
version: next
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/next/zh-tw/pro/desktop/embed_ex_wiki.md
canonical_url: https://help.tableau.com/v0.0/pro/desktop/zh-tw/embed_ex_wiki.htm
source_site: help.tableau.com
content_type: documentation
content_hash: afa86949c630a4cd829460ebda63541cfa8e0c2d5086c9d95f08911320df248c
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
    
    ![含使用者名稱和密碼欄位的 Tableau 登入頁面。](/tableau/next/zh-tw/pro/desktop/zh-tw/Img/embedded14.png)