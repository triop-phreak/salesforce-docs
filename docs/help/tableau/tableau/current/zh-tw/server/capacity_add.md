---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 17c1e5ea0c91fa096fc629b3698c74a9ea637aea3daf96fa7f88f9d845a2e197
title: 將容量新增到 Tableau Server
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server/capacity_add.md
canonical_url: https://help.tableau.com/current/server/zh-tw/capacity_add.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c16f17fa26124aa8cee8436cc46504dd00ed5c037b31600bf0fe363bad130b4d
description: Add user or core capacity to Tableau Server by activating a new product key with existing keys.
---
[跳至主要內容](#main-content)

# 將容量新增到 Tableau Server

您可能需要將容量新增到您的 Tableau Server 安裝，以便可以增加使用者數（如果您有以使用者為基礎的授權），或增加內核數（如果您有為內核基礎的授權）。

Tableau 將為您提供新的產品金鑰，為現有 Tableau Server 安裝增加容量。您需要啟用此金鑰，並將它與現有的產品金鑰一起使用以獲取授權的組合容量。每個功能（如「資料管理」）和授權類型（如「Explorer」）都需要金鑰。有關金鑰和授權之間關係的詳情，請參閱 [tsm licenses list](https://help.tableau.com/current/server/zh-tw/cli_licenses_tsm.htm#TSMLicenseList)。

請按以下步驟將產品金鑰新增至 Tableau Server。

如果您的 Tableau Server 未連線至網際網路，則必須執行離線啟動。請參閱[離線啟用 Tableau Server](https://help.tableau.com/current/server/zh-tw/activate_off.htm)。

**附註：**若已升級到 Tableau Server 版本 2021.1 或更高版本，則在新增容量時不再需要重新啟動 Tableau Server。有關詳情，請參閱[零停機授權](https://help.tableau.com/current/server/zh-tw/license_zero_downtime.htm)。

1. 如果您執行 Tableau Server 的電腦已經設定為透過正向 Proxy 連線至網際網路，在啟用之前，請遵循主題[設定正向 Proxy 產品金鑰操作](https://help.tableau.com/current/server/zh-tw/activate_proxy.htm)中的程序。
2. 在瀏覽器中開啟 TSM：
    
    `https://<tsm-computer-name>:8850`
3. 在「設定」索引標籤上按一下「授權」，並按一下「啟用授權」：
    
    ![顯示 Tableau Server 授權清單及其到期日期的授權設定頁面。](/tableau/current/zh-tw/server/zh-tw/Img/licensing.png)
4. 輸入或粘貼新產品金鑰並按一下**「啟用」**。
    
    ![授權啟動快顯窗口，其中包含一個用於輸入 20 個數位 Tableau Server 產品金鑰的欄位。](/tableau/current/zh-tw/server/zh-tw/Img/license-activate02_tsm.png)
5. 啟動授權後，系統可能會提示您註冊 Tableau。在「註冊」頁面上的欄位中輸入您的資訊，然後按一下「註冊」。
    
    ![Tableau Server 啟用精靈的註冊步驟，其中包含填入聯絡資訊、公司資訊和區域詳細資料的必填欄位。](/tableau/current/zh-tw/server/zh-tw/Img/install_02_register.png)

1. 如果您執行 Tableau Server 的電腦已經設定為透過正向 Proxy 連線至網際網路，在啟用之前，請遵循主題[設定正向 Proxy 產品金鑰操作](https://help.tableau.com/current/server/zh-tw/activate_proxy.htm)中的程序。
2. 將產品金鑰複製到您的電腦。
3. 執行以下命令：
    
    `tsm licenses activate --license-key <license key>`
4. 啟動授權後，需要註冊 Tableau Server。為此，請建立一個登錄檔案，然後使用 `tsm register` 命令將其作為選項進行傳遞。
    
    1. 組建一個可以透過執行以下命令來編輯的範本：
        
        `tsm register --template > /path/to/<registration_file>.json`
    2. 編輯範本檔案以建立完成的登錄檔案。
        
        以下是採用所需格式的登錄檔案的範例：
        
        {
         "zip" : "97403",
         "country" : "USA",
         "city" : "Springfield",
         "last\_name" : "Simpson",
         "industry" : "Energy",
         "eula" : "yes",
         "title" : "Safety Inspection Engineer",
         "phone" : "5558675309",
         "company" : "Example",
         "state" : "OR",
         "department" : "Engineering",
         "first\_name" : "Homer",
         "email" : "homer@example.com"
        }
    3. 儲存對檔案進行的變更之後，使用 `--file` 選項傳遞該檔案以註冊 Tableau Server：
        
        `tsm register --file /path/to/<registration_file>.json`
        
        例如：
        
        `tsm register --file C:\Users\mwatson\Documents\tableau-reg-file.json`