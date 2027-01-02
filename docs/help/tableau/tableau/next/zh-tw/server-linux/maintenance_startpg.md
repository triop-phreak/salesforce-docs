---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3d72a7409720b18b1886c343492793f956553a333a936056941ad4630d297049
title: 為所有使用者設定預設開始頁面
collection: tableau
version: next
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/next/zh-tw/server-linux/maintenance_startpg.md
canonical_url: https://help.tableau.com/v0.0/server-linux/zh-tw/maintenance_startpg.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e8919ab42c794201087a38e1b22e8cf2a1e9e4f5968b7263ac5565620cc068d9
description: Set the default start page for all users on a Tableau Cloud site.
---
[跳至主要內容](#main-content)

# 為所有使用者設定預設開始頁面

在新的部署中，當使用者登入 Tableau Server 網頁製作環境時，他們會進入主頁螢幕，其顯示基於角色的歡迎橫幅。主頁還會顯示最近檢視、我的最愛以及檢視最多的網站內容。作為伺服器管理員，您可以在伺服器和網站層級變更使用者的預設登錄頁面。例如，您可以顯示所有工作簿，使用者登入時將看到其具有存取權限的工作簿。

### 為所有使用者設定預設開始頁面

1. 顯示您希望使用者登入網站時作為預設頁面看到的頁面或篩選檢視。
2. 在頁面右上角選取您的設定檔圖示。
3. 若要設定起始頁面：
    
    - 網站上的所有使用者：按一下 \[設定為起始頁面\] 以及 \[對於此網站上的使用者\]。
    - 伺服器上的所有使用者：按一下 \[設定為起始頁面\] 以及 \[對於所有伺服器使用者\]。
    
    ![為所有伺服器使用者設定開始頁面的功能表。](/tableau/next/zh-tw/server-linux/zh-tw/Img/maintenance_set_defaultpg.png)

## 使用者設定起始頁面及階層

使用者可以從他們的設定檔圖示設定其自己的起始頁面，並且還可以在他們的帳戶設定中重設其起始頁面（請參閱 [\[存取您的設定檔和帳戶設定\]](https://help.tableau.com/current/pro/desktop/zh-tw/help.htm#useracct.htm)）。

如果使用者設定其自己的起始頁面，其會覆寫伺服器管理員設定的任何起始頁面。下次使用者登入時，他們會登錄他們設定的起始頁面。如果伺服器管理員同時設定伺服器和網站的起始頁面，預設情況下，使用者將登入為他們設定的起始頁面（如果有），然後是網站起始頁面，最後是伺服器起始頁面。如果使用者或管理員均未設定起始頁面，預設情況下，使用者將登入主頁。