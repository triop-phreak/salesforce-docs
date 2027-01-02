---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 17a0348bb9d35fd3d471d0b0c53afa5a03ee624e5c15b26216d6be2e9341ec16
title: 清除儲存的資料連線密碼
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server/maintenance_clearpw.md
canonical_url: https://help.tableau.com/current/server/zh-tw/maintenance_clearpw.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ca448bda65d8408426af3910224d0ac3136e890bf3d452f2a12a599e133cabde
description: Clear saved data connection passwords for all Tableau Server users.
---
[跳至主要內容](#main-content)

# 清除儲存的資料連線密碼

作為伺服器管理員，若您允許使用者儲存資料來源密碼，則伺服器使用者可以跨多個造訪和瀏覽器儲存資料來源密碼，這樣每次連線到資料來源時就不會再提示輸入認證。

您可以重設所有 Tableau Server 使用者的資料來源密碼。這樣，當使用者下次存取需要進行資料庫驗證的檢視時，會強制他們登入到資料來源。伺服器使用者也可透過 [\[使用者喜好設定\]](https://help.tableau.com/current/pro/desktop/zh-tw/useracct.htm) 頁面單獨清除儲存的資料連線密碼。

### 清除為所有伺服器使用者儲存的資料連線密碼：

1. 在單網站伺服器中，按一下 \[設定\] \> \[常規\] 。在多網站伺服器中，按一下 \[管理所有網站\]，然後按一下 \[設定\] > \[常規\]。
    
    ![Tableau 站台設定頁面的「一般」索引標籤。](/tableau/current/zh-tw/server/zh-tw/Img/maintenance1a.png)
2. 在 \[儲存的認證\] 下，按一下 \[清除所有已儲存的認證\] 。
    
    ![已儲存的憑證設定，帶有用於清除所有突出顯示已儲存憑證的按鈕。](/tableau/current/zh-tw/server/zh-tw/Img/maintenance5.png)