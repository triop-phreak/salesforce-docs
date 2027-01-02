---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 573a5d58d67756f61d1e3b648dd8c2b409e0cd128c041b4f65a0743415a29b93
title: 啟用並註冊 Tableau Server
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server/activate.md
canonical_url: https://help.tableau.com/current/server/zh-tw/activate.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0425c39c00c34a6a2ff897a866e208a39be8e8721fa560e6f548ecd172d70047
description: Activate and register Tableau Server with a product key to enable it and assign user license levels.
---
[跳至主要內容](#main-content)

# 啟用並註冊 Tableau Server

在使用 Tableau Server 之前，必須啟用並進行註冊。

Tableau Server 要求至少使用一個產品金鑰來同時啟用伺服器和指定可為使用者分配的授權層級數。您可以從[客戶入口網站](https://customer.tableau.com/)存取產品金鑰。

如果需要在離線電腦中啟用 Tableau Server，請參閱[離線啟用 Tableau Server](https://help.tableau.com/current/server/zh-tw/activate_off.htm)。如果需要啟用附加產品金鑰以將容量新增到現有的 Tableau Server 安裝，請參閱[將容量新增到 Tableau Server](https://help.tableau.com/current/server/zh-tw/capacity_add.htm)。

## 必要條件

在繼續執行本主題中的程序之前，請完成[安裝和設定 Tableau Server](https://help.tableau.com/current/server/zh-tw/install_config_top.htm)中簡述的以下必要條件：

- [安裝 TSM](https://help.tableau.com/current/server/zh-tw/setup.htm)
- TSM 會使用連接埠 8850。如果執行本機防火牆，請開啟連接埠 8850。
- [設定正向 Proxy 產品金鑰操作](https://help.tableau.com/current/server/zh-tw/activate_proxy.htm)

1. 如果您執行 Tableau Server 的電腦已經設定為透過正向 Proxy 連線至網際網路，在安裝之前，請遵循主題[設定正向 Proxy 產品金鑰操作](https://help.tableau.com/current/server/zh-tw/activate_proxy.htm)中的程序。
2. [登入到 Tableau 服務管理員 Web UI](https://help.tableau.com/current/server/zh-tw/sign_in_tsm.htm).
    
    您使用的帳戶必須在安裝 TSM 的電腦上具有管理權限。
3. 在**「啟用」**頁面上，輸入或貼上產品金鑰，然後按一下**「啟用產品金鑰」**。
    
    **附註：**在 2023.3.0 之前的版本中，會顯示啟用試用授權的選項。從版本 2023.3.0 開始，此選項已淘汰（已移除）。若要瞭解試用 Tableau Server 的選項，請聯絡您的客戶代表。
    
    啟用產品金鑰後，它會顯示在**「已啟用的產品金鑰」**下。
    
    ![Tableau Server 啟用畫面，其中包含輸入 20 個字元的授權產品金鑰的欄位。](/tableau/current/zh-tw/server/zh-tw/Img/install_01_activate.png)
4. 要啟用另一個產品金鑰，請輸入剛剛輸入的金鑰以新增新的產品金鑰，然後按一下啟用產品金鑰。啟用產品金鑰後，它會顯示在「已啟用的產品金鑰」下。繼續以這種方式新增產品金鑰，直到完成。
5. 啟用完產品金鑰後，按下 「下一步」 。
    
    **附註：**如果啟動的產品金鑰沒有必要的容量（如核心不足或只有 Viewer 身分的產品金鑰），Tableau 服務管理員將顯示「套用的授權不足」對話框。按下 「啟用另一個產品金鑰」以新增另一個產品金鑰並增加 Tableau Server 安裝的容量
    
    ![有關 Tableau Server 部署的產品金鑰啟用不足的通知。](/tableau/current/zh-tw/server/zh-tw/Img/install_01_insufficient_product_keys.png)
6. 在「註冊」頁面上的欄位中輸入您的資訊並按一下「註冊」。
    
    ![Tableau Server 啟用精靈的註冊步驟，其中包含填入聯絡資訊、公司資訊和區域詳細資料的必填欄位。](/tableau/current/zh-tw/server/zh-tw/Img/install_02_register.png)

### 設定正向 Proxy

如果您執行 Tableau Server 的電腦已經設定為透過正向 Proxy 連線至網際網路，在安裝之前，請遵循主題[設定正向 Proxy 產品金鑰操作](https://help.tableau.com/current/server/zh-tw/activate_proxy.htm)中的程序。

### 啟用 Tableau Server

若要啟用 Tableau Server 以供生產使用，您必須有產品金鑰。

若要啟用產品金鑰，請執行以下命令：

```
tsm licenses activate -k <product key>
```

若要啟用為期兩週的試用版，請執行以下命令：

```
tsm licenses activate -t
```

如果您無法啟用 Tableau，例如，如果您收到如下錯誤：

License Server not available

請參閱[離線啟用 Tableau Server](https://help.tableau.com/current/server/zh-tw/activate_off.htm)。

**如果我在嘗試執行 TSM 命令時出現拒絕存取的錯誤，該怎麼辦？**

驗證您使用的帳戶是否為安裝 Tableau Server 的 Windows 電腦上的「本機系統管理員」群組的成員。

### 註冊 Tableau Server

啟動後，您需要註冊 Tableau Server。為此，請建立一個登錄檔案，然後使用 `tsm register` 命令將其作為選項進行傳遞。

1. 產生一個可以透過執行以下命令來編輯的範本：
    
    `tsm register --template > /path/to/<registration_file>.json`
2. 編輯範本檔案以建立完成的登錄檔案。
    
    以下是採用所需格式的登錄檔案的範例：
    
    ```
    {
        "first_name" : "Andrew",
        "last_name" : "Smith",
        "phone" : "311-555-2368",
        "email" : "andrew.smith@mycompany.com",
        "company" : "My Company",
        "industry" : "Finance",
        "company_employees" : "500",			
        "department" : "Engineering",
        "title" : "Senior Manager",
        "city" : "Kirkland",
        "state" : "WA",
        "zip" : "98034",
        "country" : "United States",
        "opt_in" : "false",
        "eula" : "accept"
    }
    ```
    
    **附註：**
    
    - `opt_in` 欄位代表您從 Tableau 接收行銷通訊的偏好。很多國家/地區的預設值為 `false`。具體國家的法律會影響此欄位值。有關詳情，請參閱 Salesforce 網站上的[隱私權資訊](https://www.salesforce.com/ap/company/privacy/)。
    - `eula` 欄位確認您接受使用者授權合約 (EULA)。預設值為 `accept`。您必須接受 EULA 才能使用 Tableau Server。如果不接受，則無法執行 Tableau Server。
3. 儲存對檔案進行的變更之後，使用 `--file` 選項傳遞該檔案以註冊 Tableau Server：
    
    `tsm register --file /path/to/<registration_file>.json`
    
    例如：
    
    `tsm register --file C:\Users\mwatson\Documents\tableau-reg-file.json`

若有資料管理或 Advanced Management 的產品金鑰，則必須啟用該金鑰才能使用附加功能。只有在伺服器上至少啟用了一個容量產品金鑰後，才應啟用這些授權的產品金鑰。

- 有關 Tableau 資料管理 的授權資訊，請參閱[授權 資料管理](https://help.tableau.com/current/server/zh-tw/dm_license.htm)。
- 有關 Tableau Advanced Management 的授權資訊，請參閱[关于 Tableau Server 中的 Tableau Advanced Management](https://help.tableau.com/current/server/zh-tw/itm_intro.htm) 。

## 後續步驟

- [設定初始節點設定](https://help.tableau.com/current/server/zh-tw/config_general.htm)

## 此區段的其他文章