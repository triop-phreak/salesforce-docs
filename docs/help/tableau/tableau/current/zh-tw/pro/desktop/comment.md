---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7a09d4dada7ece7c4af57f8c94f5a43b8bd7ed93616c91e1a50f1f38381aec88
title: 向檢視新增註解
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/pro/desktop/comment.md
canonical_url: https://help.tableau.com/current/pro/desktop/zh-tw/comment.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0974916deb397bbb9b6ae147b9612a6e2cf69f5c9142511954ea4a109cff09b2
description: Add comments on views and @mention other users to share data discoveries.
products:
  - Tableau Cloud
  - Tableau Server
---
[跳至主要內容](#main-content)

# 向檢視新增註解

註解使您能與其他 Tableau Server 或 Tableau Cloud 使用者討論資料發現。

**提示：**若要在重新發佈工作簿時保留註解，請確保使用相同的工作簿和檢視名稱。

## 新增註解

1. 在檢視上方的工具列中，按一下註解按鈕。
    
    ![遊標懸停在新增或檢視註解圖示上的工具列。](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/comment_toolbar_highlight.png)
2. 在右側的「註解」窗格中，輸入備註。
3. 若想將註解通知他人，請使用@提及。@提及搜尋會按字母順序最多顯示十位使用者。若找不到某人，請嘗試搜尋使用者名稱，而不是顯示名稱，例如 jjohnson，而不是 Jane Johnson。
    
    ![用於新增要在註解中提及的個人姓名的欄位。](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/comment_mention.png)
4. 如果已對檢視進行篩選，請按一下快照集圖示 ![註解快照圖示由條形圖描繪，角落裡有迴紋針。](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/comment_snapshot_icon.png) 以共用突出顯示所描述資料的互動式影像。
    
    **附註：**如果檢視是[已篩選使用者](https://help.tableau.com/current/pro/desktop/zh-tw/publish_userfilters.htm)的檢視，則快照集圖示不會出現，從而保護安全資料。
5. 按一下 \[發佈\] 。
    
    ![兩個使用者之間關於長條圖中資料點的註解線程的窗格檢視。](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/comments_pane.png)
6. 若要篩選檢視並詳細檢視資料快照集，請將游標暫留在縮圖上，並按一下 \[查看\] 。
    
    ![有關條形圖的註解快照的窗格檢視。](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/comments_pane_view_snapshot.png)
    
    您提及的人將收到有關您註解的通知。通知可以透過電子郵件、Tableau 的應用程式內通知中心或 Tableau for Slack 應用程式（若網站連線到 Slack 工作區）來傳送。有關詳細資訊，請參閱[管理您的帳戶設定](https://help.tableau.com/current/pro/desktop/zh-tw/useracct.htm "#change-notification-settings")和[使用適用於 Slack 的 Tableau 應用程式接收通知、搜尋和共用](https://help.tableau.com/current/pro/desktop/zh-tw/slack_tableau.htm)。

## 刪除註解

如果註解不必要或不準確，您可以快速將其刪除。只需按一下右上角的 X。

![含 X 圖示的註解用於刪除突出顯示註解。](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/comment_delete.png)

如果您是註解的建立者、內容所有人或具有相應網站角色的項目主管，或者是管理員，則可以刪除註解。若要瞭解需要哪些網站角色才能獲得完全項目主管存取權限，請參閱 Tableau Cloud 說明中的[專案級管理](https://help.tableau.com/current/online/zh-tw/projects.htm#project-admin "連結會在新瀏覽器標籤頁中開啟文章。")。