---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a3f302c7da93d7d3f93dd7b186e98d2111a0c8008a910ea26e4c1f5f87e73f12
title: 清除儲存的資料連線密碼
collection: tableau
version: next
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/next/zh-tw/server-linux/maintenance_clearpw.md
canonical_url: https://help.tableau.com/v0.0/server-linux/zh-tw/maintenance_clearpw.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d412bb500533b4441c0c27c42c788de0ea65a4ed8cdcb87a0c56276b8150fa4d
description: Clear saved data connection passwords for all Tableau Server users.
---
[跳至主要內容](#main-content)

# 清除儲存的資料連線密碼

作為伺服器管理員，若您允許使用者儲存資料來源密碼，則伺服器使用者可以跨多個造訪和瀏覽器儲存資料來源密碼，這樣每次連線到資料來源時就不會再提示輸入認證。

您可以重設所有 Tableau Server 使用者的資料來源密碼。這樣，當使用者下次存取需要進行資料庫驗證的檢視時，會強制他們登入到資料來源。伺服器使用者也可透過 [\[使用者喜好設定\]](https://help.tableau.com/current/pro/desktop/zh-tw/useracct.htm) 頁面單獨清除儲存的資料連線密碼。

### 清除為所有伺服器使用者儲存的資料連線密碼：

1. 在單網站伺服器中，按一下 \[設定\] \> \[常規\] 。在多網站伺服器中，按一下 \[管理所有網站\]，然後按一下 \[設定\] > \[常規\]。
    
    ![Tableau 站台設定頁面的「一般」索引標籤。](/tableau/next/zh-tw/server-linux/zh-tw/Img/maintenance1a.png)
2. 在 \[儲存的認證\] 下，按一下 \[清除所有已儲存的認證\] 。
    
    ![已儲存的憑證設定，帶有用於清除所有突出顯示已儲存憑證的按鈕。](/tableau/next/zh-tw/server-linux/zh-tw/Img/maintenance5.png)