---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 18280a3a74b67dc09b74f784959474b2f63b1df273be34207dfec230c22d3201
title: 新增、重新命名、刪除或啟用站台
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/online/cloud_manager_sites.md
canonical_url: https://help.tableau.com/current/online/zh-tw/cloud_manager_sites.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 42b18c3a760379dcd566238a00cebbba6b8e6f3ec72aaa2b30d75309349850f8
description: Add, rename, delete, and activate Tableau Cloud sites in Tableau Cloud Manager.
---
[跳至主要內容](#main-content)

# 新增、重新命名、刪除或啟用站台

在 Tableau Cloud Manager (TCM) 中，您所管理的站台對應組織內的 Tableau Cloud 站台。預設情況下，一個租用戶最多包含 3 個站台，但此容量會隨著不同的授權類型而增加 – 使用 [Enterprise](https://help.tableau.com/current/online/zh-tw/to_tab_enterprise_features.htm) 授權最多可包含 10 個站台，使用 [Tableau+](https://help.tableau.com/current/online/zh-tw/to_tab_plus_features.htm) 授權最多可包含 50 個站台。

**附註：**多站台試驗計畫客戶沒有資格使用 Tableau Cloud Manager 管理多個站台。有關功能可用性的更多資訊，請聯絡您的 Tableau 客戶代表。

「站台」頁面包含租用戶中每個站台的資料，包括站台位置、使用者計數和儲存空間使用情況。TCM 可讓您管理站台和使用者，但不能擴充到控管內容和站台設定。這些功能是為具有站台管理員角色的使用者保留的，他們在站台層級擁有必要的存取權和權限。

本主題會向您逐步解說在 TCM 中新增新站台和修改現有站台的步驟。

## 新增站台

作為雲端管理員，您可以透過新增新站台來擴充組織在 Tableau Cloud 中的功能。當您必須與其他使用者分開來管理一組獨特的使用者及其內容時，Tableau 會建議建立站台。請考慮為以下情境建立站台：

- **環境隔離：**區分開發、測試和生產環境。
- **專案隔離：**適用於需要保密或獨立於現有專案的專案。
- **區域要求：**擴充到新區域或要遵守特定資料常駐和隱私權法律時。

若要新增站台，請遵循下列步驟：

1. 以雲端管理員身分登入 Tableau Cloud Manager。
2. 在「站台」頁面上，按一下「新增站台」。
3. 填寫「新增站台」對話方塊中的欄位：
    
    ![](/tableau/current/zh-tw/online/zh-tw/Img/tcm_sites_new.png)
    
    1. **站台名稱：** Tableau Cloud 站台的名稱。站台名稱可以是您的組織或特定團隊的名稱，例如銷售或行銷團隊。提供描述性名稱可讓使用者快速瞭解站台的預期用途。
        
        - 在 Tableau Cloud Manager (TCM) 和託管租用戶的 Tableau Cloud Pod 中必須唯一。
        - 只能包含 Unicode 字母、數字和字元 `!@$%*.?-_,'()&/:#`。
        - 不得超過 80 個字元。
    2. **站台 URI：**使用者為登入站台而輸入的統一資源識別碼 (URI)。
        
        - 在所有 Tableau Cloud Pod 中必須唯一。
        - 只能包含字母（`A-Z`、`a-z`）、數字 (`0-9`)、連字號 (`-`) 或底線 (`_`)。
        - 必須以字母或數字開頭和結尾。
    3. **站台位置：**託管 Tableau Cloud 站台的區域或 Pod。我們建議選取距離使用者群最近的位置。
    4. **初始站台管理員：**初始站台管理員的電子郵件地址。若要存取站台的分析和設定，請將您自己新增為初始站台管理員。稍後可以新增其他站台管理員。
4. 檢閱值並按一下「建立」。

初始站台管理員會收到一封電子郵件，其中包含登入站台的步驟。有關詳情，請參閱[登入 Tableau Cloud](https://help.tableau.com/current/online/zh-tw/to_signin.htm)。

### 修改站台驗證

站台驗證只能由站台管理員直接在站台層級進行設定。如果您是雲端管理員，則也必須具有站台管理員權限才能變更驗證設定。有關詳細資訊，請參閱[為 Tableau Cloud 站台設定驗證](https://help.tableau.com/current/online/zh-tw/cloud_manager_auth.htm#configure-site-auth)。

### 無法新增新站台

在租用戶中新增站台後，您會看到以下錯誤：

_「無法建立站台，因為沒有可用容量。請編輯預設站點限制或自訂雲端限制，然後再試一次。」_

當沒有足夠的最低容量可用於建立新站台時，可能會出現此問題。租用戶上的每個站台都需要最低容量分配才能執行。若要解決此問題，請檢閱最小容量限制表（由 Tableau 定義），並為新站台提供更多可用容量。

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');margin-left: 0;margin-right: auto;" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>容量類型</b></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><b>最小容量限制</b></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">擷取並行</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">1</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">擷取 API</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">5</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">訂閱並行</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">1</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">發佈 API&nbsp;</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">5</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">流程並行</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">0</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">VizQL 資料服務 API</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">0</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">視覺效果（若取得基於容量的模式授權）</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">10</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Pulse 摘要（若取得基於容量的模式授權）</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">0</td></tr></tbody></table>

要提供更多容量，請考慮從其他站台移動容量，以提供更多未配置的容量。

1. 以雲端管理員身分登入 [Tableau Cloud Manager](https://cloudmanager.tableau.com/)。
2. 在左側瀏覽窗格中，前往容量頁面。
3. 在容量頁面上，按一下自訂站台限制按鈕。
4. 確定具有您可以提供容量的網站和容量類型。
5. 輸入一個值或選取容量類型旁邊的向下箭頭按鈕以減少容量限制。
6. 完成後，請按一下「儲存」。

透過自訂容量限制提供部分容量後，再次新增新站台。有關新增站台的詳情，請參閱[新增、重新命名、刪除或啟用站台](#)。

## 重新命名站台

可以重新命名站台以反映組織變更。重新命名站台會更新站台統一資源識別碼 (URI)，這將使現有的站台參考失效。

**重要提示：**變更站台名稱是一個中斷性過程，影響站台所有內容的存取。變更後，請指示站台管理員和使用者使用新的站台 URI 更新其書籤、內嵌檢視和外部應用程式。

首先重新命名一個測試站台，以瞭解其影響。測試可驗證連結和應用程式是否正常運作，並讓您有時間在重新命名生產站台之前讓使用者做好準備。

若要重新命名站台，請遵循下列步驟：

1. 以雲端管理員身分登入 Tableau Cloud Manager。
2. 在站台頁面上，選取要重新命名的站台。
3. 按一下動作功能表或省略符號圖示 (**...**)，然後選取重新命名。
4. 在「重新命名站台」對話方塊中填寫欄位：
    
    1. **新站台名稱：**Tableau Cloud 站台的新名稱。
        
        - 在 Tableau Cloud Manager (TCM) 和託管租用戶的 Tableau Cloud Pod 中必須唯一。
        - 只能包含 Unicode 字母、數字和字元 `!@$%*.?-_,'()&/:#`。
        - 不得超過 80 個字元。
    2. **新站台 URI：**使用者登入站台時輸入的新 URI。此 URI 會自動更新以符合新站台名稱，但可以輸入自訂值。
        
        - 在所有 Tableau Cloud Pod 中必須唯一。
        - 只能包含字母（`A-Z`、`a-z`）、數字 (`0-9`)、連字號 (`-`) 或底線 (`_`)。
        - 必須以字母或數字開頭和結尾。
5. 檢閱值，並按一下重新命名。

## 刪除站台

刪除站台會立即停用站台，並排程在 30 天後將其刪除。在此期間，使用者無法存取站台，但可以在 30 天內隨時重新啟用站台。在繼續刪除之前，請確保站台管理員已通知內容擁有者備份所有必要的工作簿和資料來源。30 天后，站台刪除將不可逆轉，所有發佈的內容將永久移除。

**附註：**若您不小心刪除了站台，請等待最多 24 小時以完成該操作，然後再嘗試重新啟用該站台。

若要刪除站台，請遵循下列步驟：

1. 以雲端管理員身分登入 Tableau Cloud Manager。
2. 瀏覽至「站台」頁面，然後選取要刪除的站台旁的核取方塊。
3. 按一下「動作」功能表或省略符號圖示 (**...**)，並選取「刪除」。
4. 在確認對話方塊中，按一下「刪除」。將出現一條通知，表示該站台已排程刪除。

排程刪除站台後，其會反映「待刪除」狀態，並在刪除後從 Cloud Manager 的「站台」頁面中移除。若要檢視刪除前的剩餘天數，請將滑鼠暫留在「狀態」欄中的資訊圖示上。

![](/tableau/current/zh-tw/online/zh-tw/Img/tcm_sites_delete_info.png)

## 啟用站台

雲端管理員可以啟用排程在 30 天內刪除的站台，以防止永久移除並確保繼續可用。

若要啟用站台，請遵循下列步驟：

1. 以雲端管理員身分登入 Tableau Cloud Manager。
2. 瀏覽至「站台」頁面，然後選取要啟用的站台旁的核取方塊。
3. 按一下「動作」功能表或省略符號圖示 (**...**)，然後選取「啟用」。
4. 在確認對話方塊中，按一下「啟用」。

站台啟用後，其將反映「使用中」狀態，使用者將可以再次存取。啟用站台會保留所有現有工作簿和資料來源，而不進行任何變更。

### 使用者啟用和站台角色

啟用站台時，使用者將還原為排程刪除該站台之前所擔任的角色。若沒有足夠的可用授權，例如其他站台在暫停狀態期間耗用授權時，則會新增使用者，直到可用授權計數耗盡。站台上的任何剩餘使用者均未取得授權。

若要向受影響的使用者授與授權，請跨站台調整站台角色限制。有關詳細資訊，請參閱[管理站台角色限制](https://help.tableau.com/current/online/zh-tw/cloud_manager_site_role_limit.htm)。