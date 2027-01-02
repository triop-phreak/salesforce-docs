---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 82005e46baecacb917030824fe7835f3b16de8f39ae573daffbd585a45ddeb69
title: 關於 Tableau 版本預覽
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/online/release_preview.md
canonical_url: https://help.tableau.com/current/online/zh-tw/release_preview.htm
source_site: help.tableau.com
content_type: documentation
content_hash: cd1c08e0bafa1f9e55ab4b62d25f51a5ba81681734c8a555ac8a53065e10fd7d
description: Create release preview sites to assess Tableau Cloud major releases before production.
---
[跳至主要內容](#main-content)

# 關於 Tableau 版本預覽

從 2025 年 4 月開始， [雲端管理員](https://help.tableau.com/current/online/zh-tw/cloud_manager_admin.htm)可以建立版本預覽站台，以評估 Tableau Cloud 主要版本的功能變更，然後再將其套用於生產環境。本主題概述了建立發佈預覽版站台有益的方案，例如用於集成測試、合規性和發佈準備情況。它還提供了有關如何使用 Tableau Cloud Manager （TCM） 建立發佈預覽站台的詳細說明。

**附註：**版本預覽僅適用於 Tableau+ 客戶。有關詳情，請參閱[關於 Tableau+ Bundle](https://help.tableau.com/current/online/zh-tw/to_tab_plus_features.htm)。

## 開始使用

發佈預覽站台允許管理員和授權使用者在 Tableau Cloud 產品升級之前評估新功能和功能變更。這些站台是在專用的有限發佈預覽環境中託管，並與標準 Tableau Cloud 站台分別更新。您建立的每個預覽版站台將計入 Tableau+ 版本附贈的 50 個站台配額。

請考慮為以下方案建立發佈預覽版站台：

- **整合測試：**測試您的獨特設定以及與即將發佈的版本的集成。這有助於為變更做好準備，並在將其套用於產品站台前做必要調整。
- **合規性：**確保您組織的分析做法和程序符合管理法規標準和內部策略，例如 GxP 與 SOX。
- **版本準備情況：** 瞭解新增功能以及如何為最終使用者制定溝通、訓練與採用計劃。

## 版本通訊

發佈預覽站台的雲端和站台管理員將在發佈前兩周和更新完成後在預覽站台內收到產品內通知。通知包括暫定版本排程與 Tableau Cloud 說明文件連結。

版本預覽站台的版本部署獨立於標準 Tableau 版本發佈過程。版本預覽站台將至少比標準 Tableau Cloud 站台提前兩周更新主要版本。有關 Tableau Cloud 維護通訊與版本終止的更多資訊，請參閱 [Tableau Cloud 系統維護](https://help.tableau.com/current/online/zh-tw/to_maintenance_schedule.htm)。

## 建立版本預覽站台

與租用戶中的其他站台類似，雲端管理員可以透過 Tableau Cloud Manager （TCM） 建立版本預覽站台。請按照以下步驟建立發佈預覽版站台：

1. 以雲端管理員身分登入 Tableau Cloud Manager。
2. 在「站台」頁面中選取「新增站台」。
3. 在「新增站台」對話方塊中，移至「站台位置」，然後從下拉式功能表中選取帶有「版本預覽」首碼的位置。例如，`Release Preview - US West - Oregon`。
    
    ![](/tableau/current/zh-tw/online/zh-tw/Img/release_preview_site_location.png)
4. 填寫對話方塊中的其餘欄位，然後選取「建立」。

有關在 TCM 中管理站台的詳情，請參閱[新增、重新命名、刪除或啟用站台](https://help.tableau.com/current/online/zh-tw/cloud_manager_sites.htm)。

## 使用 Tableau 版本導覽器探索功能變更

可以使用 Tableau 版本導覽器儀表板探索部署到版本預覽站台的變更。在將變更套用至產品環境前，可在儀表板中顯示包含的功能。

![](/tableau/current/zh-tw/online/zh-tw/Img/release_preview_navigator.png)

要查看版本預覽站台中包含的功能，請執行以下步驟：

1. 前往 [Tableau Cloud 版本說明](https://help.tableau.com/current/online/zh-tw/whatsnew_online.htm)，然後向下捲動至 Tableau 版本導覽儀表板。請記住，內嵌資料表可能會因瀏覽器的縮放層級而有所不同。為取得更好的檢視體驗，可以在 [Tableau Public](https://public.tableau.com/app/profile/tableau.core.product.marketing/viz/ReleaseNavigator-V21/FeaturesInVersionDash) 上查看完整的儀表板。
2. 在每個項目描述的開頭尋找 \[Release Preview\] ，以查看預覽站台上可用的功能。版本預覽更新位於儀表板頂部。
3. 要存取具体功能文件，請選取該功能或將滑鼠懸停在該功能上。此時會出現一個工具提示，其中包含 Tableau Cloud 說明主題的連結。
    
    **附註：**版本預覽連結使用臨時 URL，例如 `https://help.tableau.com/**release-preview**/online/en-us/<feature_name>`。這些主題會介紹即將推出的功能，具體內容可能會有所變化。有關產品升級後的最終功能詳細資訊，請參閱目前版本的 Tableau 說明。例如：`https://help.tableau.com/**current**/online/en-us/<feature_name>`。