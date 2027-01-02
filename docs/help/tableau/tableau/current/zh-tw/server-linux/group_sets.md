---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 29cfdeb912473a1be292e5b19d0e1e4f4a498c01f23e277e2c5a515f20bb2a34
title: 使用群組集
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server-linux/group_sets.md
canonical_url: https://help.tableau.com/current/server-linux/zh-tw/group_sets.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7396696c124644a679f6064bc7b58ebab3062d9ae69a71525a104afc92d0201c
description: Create and use group sets to apply granular, group-dependent content permissions.
---
[跳至主要內容](#main-content)

# 使用群組集

從 Tableau 伺服器 2024.2開始，可以使用群組集為群組建立容器。群組集可以包含一個或多個群組，並可用於對依賴於群組集的內容權限套用更細微的規則。啟用基於群組集的功能時，屬於該群組集群組中的使用者必須是所有群組的成員，才能評估該功能。透過這種方式，群組集強制執行 AND 邏輯。

**群組集的好處：**

- 可以在權限規則中將已同步群組與本機群組混合配對，以啟用更動態的存取控制情境。
- 在權限規則中對群組使用 AND 邏輯，可以簡化某些情境的存取控制

**附註：**

- 群組集權限規則在使用者和群組規則之後進行評估。有關規則的詳情，請參閱[評估權限規則](https://help.tableau.com/current/server-linux/zh-tw/permission_effective.htm#EvaluatePermRules)。
- 群組集只能由 伺服器管理員建立。
- 群組集不能作為群組的群組使用。

## 開啟群組集

在群組集可用於權限之前，必須啟用群組集設定。

1. 以伺服器管理員登入至 Tableau Server。
2. 巡覽至設定頁面。
3. 在群組集區段下，選取允許群組集核取方塊。
    
    ![](/tableau/current/zh-tw/server-linux/zh-tw/Img/abac_groupset_setting.png)

啟用群組集後，巡覽窗格中會顯示專用的群組集頁面。

## 建立群組集

若要建立群組集，請巡覽至群組集頁面並像建立群組一樣建立群組集。

1. 以伺服器管理員登入至 Tableau Server。
2. 巡覽至群組集頁面並按一下新增群組集按鈕。
3. 為群組輸入名稱，並按一下建立。
    
    ![](/tableau/current/zh-tw/server-linux/zh-tw/Img/abac_groupset_create.png)
4. 在「群組集」表中，按一下剛剛建立的群組集名稱，然後按一下新增群組按鈕。
5. 從可用群組清單中，選取要新增至群組集中的群組，然後按一下新增按鈕。
    
    ![](/tableau/current/zh-tw/server-linux/zh-tw/Img/abac_groupset_add_groups.png)

## 設定群組集的權限

若要使用群組集，作為站台管理員、專案負責人或內容擁有者，請新增或編輯內容的權限以使用群組集。

例如，假設您是「擊球手」工作簿的擁有者。若要根據群組集套用權限，請執行下列動作：

1. 前往工作簿並從動作功能表選取權限。
2. 在權限對話方塊中，按一下新增群組/使用者規則按鈕，然後執行以下動作：
    1. 在文字方塊中輸入群組集名稱，例如「所有承包商」。
    2. 在範本中選取所需的功能。
    3. 按一下「儲存」。
        
        ![](/tableau/current/zh-tw/server-linux/zh-tw/Img/abac_groupset_permissions.png)

使用群組集模型應用程式權限時，建立的權限會影響具有下列群組成員資格的使用者：群組集中的_全部_群組。

例如，可以根據使用者的區域群組隸屬限制對不同工作簿檢視的存取：假設使用者包括約聘、約聘主管、全職員工和全職主管，他們正在存取這些工作簿檢視。

具有檢視工作簿的預設權限的群組：全部、北、南、東、西、全職和主管。

- 對於北部地區詳細檢視：
    
    - 權限基於群組集：北部區域
    - 群組集中的群組：全職、北部
    
    結果：只有北部區域的全職員工和全職主管才能看到北部區域詳細檢視中的資料。
- 對於所有區域詳細檢視：
    
    - 群組集稱為主管
    - 群組集中的群組：全部、主管
    
    結果：只有約聘主管和全職主管才能查看「所有區域詳細資料」檢視中的資料。

有關權限詳情，請參閱[為受管理的自助服務設定專案、群組、群組集與權限](https://help.tableau.com/current/server-linux/zh-tw/projects_data_gov.htm)。