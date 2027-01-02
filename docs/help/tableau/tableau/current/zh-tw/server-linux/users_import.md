---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2a88a61583bf88397e3aece1e2597cc69e4598a2fcebeb31b54a84971a6076ac
title: 匯入使用者
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server-linux/users_import.md
canonical_url: https://help.tableau.com/current/server-linux/zh-tw/users_import.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4b78730c3528d2fd56324c4eb59d4bd102d5df4882fc3706cfaa05e17a8e5b3e
description: Import users to a Tableau Cloud site from a CSV file.
---
[跳至主要內容](#main-content)

# 匯入使用者

若要自動完成向網站新增使用者的過程，您可以建立一個包含使用者資訊的 CSV 檔案，然後匯入該檔案。

站台管理員或具備足夠權限的管理設定檔使用者，可將使用者匯入至單一特定站台；而伺服器管理員（僅限 Tableau Server）可在伺服器層級匯入使用者，後續再將其新增至多個站台。

**附註：**本主題包含匯入步驟，並且假定您已建立了該 CSV 檔案。如果您尚未建立該檔案，請參閱 [CSV 匯入檔案指導方針](https://help.tableau.com/current/server-linux/zh-tw/csvguidelines.htm)，以檢視檔案格式要求和匯入選項的清單。

## CSV 檔案

以下步驟介紹如何向網站或伺服器新增使用者。這些影像反映在網站層級新增使用者的操作。

1. 執行以下操作之一：
    
    - 若要在網站層級新增使用者，請選取 \[使用者\] ，然後選取 \[新增使用者\] 。
        
        ![選取「新增使用者」按鈕以顯示將使用者新增至站台的選項，並選取「從檔案匯入」選項。](/tableau/current/zh-tw/server-linux/zh-tw/Img/import_users_csv.png)
    - 若要在**單網站**伺服器上的伺服器層級新增使用者，請選取 \[使用者\] ，然後選取 \[新增使用者\] 。
    - 若要在**多網站**伺服器上的伺服器層級新增使用者，請開啟網站清單，並選取 \[管理所有網站\] 。選取 \[使用者\] ，然後選取 \[新增使用者\] 。
2. 按一下「從檔案匯入」，按一下「瀏覽」並巡覽到檔案，然後按一下「匯入使用者」。
    
    ![用於從檔案匯入使用者的對話方塊。](/tableau/current/zh-tw/server-linux/zh-tw/Img/users_import_local.png)
    
    Tableau 顯示匯入程序的結果。
    
    ![「匯入使用者」成功對話方塊。](/tableau/current/zh-tw/server-linux/zh-tw/Img/users_import_local2.png)
3. 按一下 \[完成\]。

## 如何指派或維護使用者的網站角色

使用 `tabcmd` 在網站層級或在單網站伺服器上進行匯入時，您可以在 CSV 檔案中指定所有使用者的網站角色。如果使用者在 Tableau Server 網站中已存在，則將應用在匯入過程中指派的網站角色，即使該網站角色比使用者的現有網站角色限制性更大。例外情況是，您無法影響伺服器管理員的網站角色。

對於多網站伺服器，當您在 \[伺服器使用者\] 頁面中匯入使用者時，將會建立沒有網站從屬關係的伺服器使用者。由於這些使用者不屬於網站，因此他們不可能有網站角色。使用者在伺服器層級可能具有的唯一網站角色是 \[未授權\] 或 \[伺服器管理員\] 。

您也可以在為使用者指派網站成員身分時指定使用者的網站角色。有關資訊，請參閱[管理使用者的網站成員身分](https://help.tableau.com/current/server-linux/zh-tw/users_view.htm#manage-site-membership)。

## 在多網站環境中的伺服器層級進行匯入

如果伺服器執行多個網站，並且您是伺服器管理員，則可以從兩個位置匯入 CSV 檔案。從關注現有使用者帳戶的角度來看，每個位置都具有不同的功能。

- \[伺服器使用者\] 頁面出現在多網站環境中。只有伺服器管理員才能存取此頁面。
    
    ![伺服器使用者資料表，包括其顯示名稱、使用者名稱、站台角色、群組數和上次登入日期。](/tableau/current/zh-tw/server-linux/zh-tw/Img/usersimport_srvrusers.png)
    
    除了新增新使用者帳戶外，如果想更新現有使用者帳戶，則可以從這裡匯入 CSV 檔案。例如，如果匯入的檔案為每個現有使用者提供了新密碼，則將會重設他們的密碼。
- \[網站使用者\] 頁面。
    
    ![站台使用者資料表，包括其顯示名稱、使用者名稱、站台角色、群組數和上次登入日期。](/tableau/current/zh-tw/server-linux/zh-tw/Img/usersimport_siteusers.png)
    
    伺服器管理員可透過 CSV 匯入來新增新使用者帳戶。如果 CSV 檔案包括現有使用者，則 \[密碼\] 和 \[顯示名稱\] 欄位必須與現有欄位相符，或者留空。如果使用新的密碼或全名，則匯入會失敗。

## 匯入到單網站環境

單網站伺服器上的伺服器和網站管理員從網站的 \[使用者\] 頁面中執行 CSV 使用者匯入。

![包括站台使用者、其使用者名稱、站台角色、群組數和上次登入日期清單的資料表。](/tableau/current/zh-tw/server-linux/zh-tw/Img/userimport_ss_users.png)

## 多網站匯入與單網站匯入

使用者可以屬於同一個伺服器上的多個網站，但該使用者必須針對每個網站使用相同的認證。當您向網站中新增使用者，並且這些使用者可能已經是其他網站的成員時，這十分重要。如果嘗試匯入已經存在的使用者，並且 CSV 檔案中使用者的認證與現有認證不相符，則該使用者的匯入將失敗。

如果將使用者匯入到網站並且認為使用者可能已存在於伺服器上，您可以嘗試將 CSV 檔案中的 **Password** 欄位留空（同時包括欄位分隔符號）。如果 CSV 中定義的使用者已經存在於另一個網站中，則會將該使用者新增到您在其中進行匯入的網站。但是，如果使用者_尚未_存在於伺服器上，則會建立使用者，並且 CSV 匯入視窗將通知您新使用者沒有密碼。您可以隨後使用伺服器管理員頁面為沒有密碼的任何使用者指派密碼。

**附註：**如果伺服器設定為使用 Active Directory 進行驗證，則使用者密碼由 Active Directory 管理，您可以將 CSV 檔案中的密碼欄位留空。