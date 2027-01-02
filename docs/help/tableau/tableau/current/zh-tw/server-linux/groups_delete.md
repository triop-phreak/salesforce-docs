---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e7c2103299ad3939fdec01ab261a20f7b8005fb8d4bfb41a8298c47a11cd070a
title: 刪除群組
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server-linux/groups_delete.md
canonical_url: https://help.tableau.com/current/server-linux/zh-tw/groups_delete.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9b6d1f212920c01fb483b211b6eff3c991af45f94bcf0a722246a2c84d7e5c5c
description: Delete groups on a Tableau site and understand the effects on users.
---
[跳至主要內容](#main-content)

# 刪除群組

可以從伺服器中刪除除所有使用者群組之外的任何群組。刪除群組時，使用者將從群組中移除，但不會從 伺服器中刪除。

1. 以管理員身分登入Tableau Server 站台。
2. 在左側瀏覽窗格中，按一下群組。
3. 在 \[群組\] 頁面上，選取一個或多個要刪除的群組。
4. 選取 \[動作\] \> \[刪除\] 。
    
    ![群組頁面，顯示已選取兩個群組，並醒目提示「刪除群組」動作。](/tableau/current/zh-tw/server-linux/zh-tw/Img/groups6.png)

## 刪除群組的效果

### 組集中的群組

開始於 Tableau Server 2024.2)，可以將群組新增至群組集中。內容權限依賴群組集時，使用者屬於群組集中的所有群組，將評估內容能力。如果刪除屬於群組集的群組，則當內容權限依賴群組集時，它可以變更使用者對 Tableau 內容的存取權限。