---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d6040f745b65cd2051d9ce77e8eb91c444d62211f31bce9d1cbf89e7e509a6c3
title: 新增專案並將內容移至其中
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server-linux/projects_add.md
canonical_url: https://help.tableau.com/current/server-linux/zh-tw/projects_add.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 643965fd13a244eb0ac4cc37d1908286f8fd84f1f5dba10f581cc49d1d74fb24
description: Add top-level and nested projects and move content between them.
---
[跳至主要內容](#main-content)

# 新增專案並將內容移至其中

Tableau 內容（例如工作簿或資料來源）必須位於專案中。從 Tableau Server 2022.3 和 Tableau Cloud 2022 年 10 月開始，若已授權 Data Management，並已啟用 Catalog，外部資產（如資料庫和表）也可以在專案中。伺服器和網站管理員可在網站中新增或移除專案，並且可以將已發佈的內容從一個專案移動到另一個專案。具有適當網站角色的專案主管可以新增或刪除子專案，並且可以在專案主管可存取的專案之間移動內容。

本文包含建立和移動專案的步驟。我們建議還要熟悉以下相關內容：

- 要瞭解專案以及何時或為什麼要使用它們，請參閱[使用專案管理內容存取權限](https://help.tableau.com/current/server-linux/zh-tw/projects.htm)。
- 在建立專案階層之前，請熟悉[權限](https://help.tableau.com/current/server-linux/zh-tw/permissions.htm#projectpermissions)。
- 若要瞭解允許完全專案主管存取權限的特定網站角色，請參閱[專案級管理](https://help.tableau.com/current/server-linux/zh-tw/projects.htm#project-admin)。

## 新增頂級或子級（巢狀）專案

1. 當您以系統管理員或專案主管身分登入 Tableau Server 時，選取「探索」，然後執行下列其中一項動作：
    
    - 選取「新建」 > 「專案」，以建立新的最上層專案（只有管理員才可以執行這項操作）。
    - 巡覽至要建立子專案的專案，並將其開啟，然後選取「新建」 > 「專案」。如果不確定在哪裡可以找到子專案，請從「探索」旁邊的下拉式功能表中選取「所有專案」，或使用右上角的篩選器。
2. 輸入專案的名稱和說明，然後按一下「建立」。
    
    ![含專案名稱和描述欄位的新專案對話方塊。](/tableau/current/zh-tw/server-linux/zh-tw/Img/projects_new1.png)
    
    您可以在專案說明中包含設定格式和超連結。為語法選取**「顯示格式設定提示」**。您還可以[新增專案影像](https://help.tableau.com/current/server-linux/zh-tw/custom_projectimage.htm)。
    
    輸入專案描述時，請在大寫字母和括號之間加入空格以顯示其中的內容，例如「PROJECT (a)」。省略此空格將導致專案描述中出現顯示問題。
    
    **附註：**若要稍後編輯專案說明，請選取該專案將其開啟，選擇名稱旁邊的資訊圖示，然後按一下**「編輯」**。

## 使用專案樹巡覽專案

預設情況下，「探索」窗格會顯示專案樹狀結構，以幫助您輕鬆瀏覽專案。可以使用專案樹在專案資料夾中尋找子專案。也可以使用專案樹來搜尋專案。  

![Tableau Cloud 中的瀏覽窗格上的專案樹。](/tableau/current/zh-tw/server-linux/zh-tw/Img/Cloud_ProjectTree.png)  

可以透過按一下「瀏覽」窗格上的專案樹圖示隱藏和取消隱藏專案樹。  
  
![Tableau Cloud 中的瀏覽窗格上的專案樹圖示。](/tableau/current/zh-tw/server-linux/zh-tw/Img/Cloud_ProjectTreeIcon.png)  

> [!TIP]
> 
> **附註：**為了確保專案樹可見，請在「探索」頁面上保持瀏覽器視窗寬度至少為 1441px。較窄的視窗（1440px 或更低）或較低解析度的顯示器將隱藏專案樹。

## 將資產移動至其他專案

1. 在「探索」區段中，找到您要移動的資產。可以使用右上角的篩選器進行搜尋，也可以巡覽專案層次結構。
2. 在工作簿的「動作」(…) 功能表上，選取「移動」。
3. 為工作簿選取新專案，然後按一下「移動內容」。
    
    ![](/tableau/current/zh-tw/server-linux/zh-tw/Img/projects_move_project.png)
    
    移動一個專案包括移動其中的所有一切，包括子專案及其資產。

### 移動專案對權限有何影響

當您移動專案時，專案主管權限會適應新的專案環境。

- 當目標專案階層處於**鎖定**狀態時，以前的專案主管權限會被刪除，並且會根據目標階層頂層設定的內容授予新專案主管權限。
- 當目標專案階層處於**「可自訂」**狀態時，以前隱式授予的專案主管權限會被刪除，顯式設定的專案主管權限會被保留，並且會根據目標階層頂層設定的內容授予新專案主管權限。

移動專案和資產時，權限可能會受到影響。有關詳情，請參閱[權限](https://help.tableau.com/current/server-linux/zh-tw/permissions.htm#moveproject)。

## 刪除專案

刪除專案時，該專案中的所有 Tableau 內容也將被刪除。如果要刪除專案但不刪除其內容，請將內容移到另一個專案，然後刪除該專案。

外部資產（如資料庫和表）不會被刪除，但會被移動到外部資產預設專案中。（在 Tableau Server 2022.3 及更早版本中，可以在外部資產中找到這些資產。）

**重要資訊**

- 您無法撤銷刪除專案。
- 刪除專案會刪除其中的所有 Tableau 內容，包括子專案及其內容，但不會刪除外部資產。
- 您不能刪除預設專案或外部資產預設專案。

要刪除專案，請執行以下操作：

1. 在「探索」區段中，找到您要移動的專案。如果不確定在哪裡可以找到專案，請從「探索」旁邊的下拉式功能表中選取「所有專案」，或使用右上角的篩選器。
2. 在專案的「動作」(…) 功能表上，選取「刪除」。
3. 確認您想要刪除專案。

## 移動資產的要求

移動資產實際上就像將其從一個專案中移除並將其發佈到另一個專案。對於非管理員，來源專案上所需的權限與目標專案上所需的權限不同。

### 所需網站角色

要移動資產，使用者必須具有以下網站角色之一：

- 伺服器管理員（僅限 Tableau Server）
- 站台管理員 Creator 或站台管理員 Explorer
- Creator 或 Explorer（可發佈）

具有伺服器管理員或網站管理員網站角色的使用者不需要任何其他能力。

### 對使用者將內容移動_到_的專案所需的權限

非管理員對於目的地專案的專案必須具有「發佈」權限功能。

### 對使用者_從中_移動內容的專案所需的權限

非管理員使用者必須

- 成為原始專案的專案擁有者、專案主管或內容擁有者
    
    或者
- 對於內容具有「移動」權限功能（或者，對於資料來源，成為資料來源擁有者）。移動具有表的資料庫時，使用者必須同時擁有資料庫_及_其表的「移動」功能。

有關移動資產詳情，請參閱[移動內容](https://help.tableau.com/current/server-linux/zh-tw/permissions.htm#MoveContent)。