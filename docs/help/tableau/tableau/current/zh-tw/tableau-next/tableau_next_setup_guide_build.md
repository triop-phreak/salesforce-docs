---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3583f276cc2982c99d0995e659183e9144f46bdf8b242df19cb1c5dba99a8abc
title: 步驟 7：建置 Tableau Next
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/tableau-next/tableau_next_setup_guide_build.md
canonical_url: https://help.tableau.com/current/tableau-next/zh-tw/tableau_next_setup_guide_build.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 81ac8e13670b9c9f6cc6e473952c28737b07442c8fc51c8c960de3eff287858d
description: "Step 7 of Tableau Next setup: build workspaces, models, metrics, and dashboards."
products:
  - Tableau Next
---
[跳至主要內容](#main-content)

# 步驟 7：建置 Tableau Next

> [!WARNING]
> 
> 自 2025 年 10 月 14 日起，Data Cloud 已更名為 Data 360。在此過渡期間，您可能會在我們的應用程式和文件中看到對 Data Cloud 的引用。雖然名稱已變更，但功能和內容保持不變。

**誰執行此步驟？**任何擁有 Tableau Next 管理員、Tableau Next 平台分析師或 Tableau Next 自助服務分析師權限集的使用者。

**關於此步驟：**完成設定並啟用這些功能後，您與您的團隊即可在 Tableau Next 中分析資料並採取相應動作。

## 建立工作區

**原因：**Tableau Next 中的所有內容都是在工作區內建立。工作區是分析師建立並重複使用分析資產的靈活位置，回答有關其資料的問題。

如何完成

1. 在 Tableau Next 首頁中按一下「新建工作區」 。
2. 為工作區命名。
3. 為該工作區新增描述。

深入瞭解： [在 Tableau Next 工作區中分析資料](https://help.salesforce.com/s/articleView?id=analytics.tua_workspace_about.htm)

## 將資料連線至工作區

**原因：**Tableau Next 依賴來自 Data Cloud 的資料。這可以是存取 Data Cloud 中的現有資產，也可以是將資料（如 CSV 或 Excel 檔案）從 Tableau Next 上傳到 Data Cloud。

如何完成

1. 新增現有的資料資產。
    
    1. 在工作區索引標籤中按下「 新增 」，然後選取 「現有資產」。
    2. 在「選取物件以新增」視窗中選取要上傳的資產。
    3. 要縮小搜尋範圍，請按型篩選資產，或在搜尋方塊中輸入名稱。
    4. 按一下 「選取」。
2. 上傳檔案。
    
    1. 在新工作區中：按一下 「連線至新資料」，然後按一下 「上載檔案」。
    2. 在現有工作區中：按一下 「新增」，選取「新增資料」，然後按一下 「上載檔案」。

瞭解詳情：[在 Tableau Next 工作區中新增資料](https://help.salesforce.com/s/articleView?id=analytics.tua_data_add.htm)

## 建立語意模型

**為什麼：**您可以藉由語意模型將資料統一為單一事實來源，供整個 Salesforce 存取。語意模型提供一種在 Salesforce 中一致解讀資料的方法，即透過將資料與標準化業務術語和邏輯對應。

如何完成

1. 在工作區中按一下 「新增」，並選取「新增語意模型」。
2. 選取要預期建立關係的資料模型物件，然後按一下「 選取」。
3. 要新增另一個資料物件，請在「資料物件」下按一下加號圖示。
4. 如果要使用公用欄位連線資料物件，則可以建立關係。您可以手動執行此操作，也可以讓 Einstein 為您[建議關係](https://help.salesforce.com/s/articleView?id=analytics.tua_data_sdm_suggest_rel.htm) 。
5. 按一下「顯示建議 」，然後查看建議並在需要時套用。您始終可以使用「建議的關係」切換開關開啟或關閉建議。
6. 透過新增更多資料物件、計算欄位、參數與邏輯檢視繼續建置模型。有關詳情，請參閱[在語意模型中建構資料](https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_data_model_builder.htm)。

**附註：**要使用服務台功能透過自然語言探索指標詳細資訊和儀表板，則需要在建構指標或儀表板的語意模型上啟用 Analytics Agent 就緒情況。

深入瞭解： [關於語意模型](https://help.salesforce.com/s/articleView?id=analytics.tua_data_sdm_about_models.htm)

## 定義和新增指標

**為什麼：**指標是一項業務 PI，可以隨時間進行跟蹤並使用它來評估效能或業務流程。指標是由一個或多個度量派生。您可以在指標中套用情緒（例如，向上是好或者壞）、聚合（例如，總和、非累積、平均值、最小值、最大值）和其他業務上情境。

如何完成

1. 在工作區中開啟要用於定義指標的模型。
2. 要建立新度量，請在 「新增」下拉式清單中選取 「度量」。
3. 定義指標值。有關詳情，請參閱[在 Data 360 中為語意模型建立指標](https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_metrics_create.htm)。

深入暸解：[關於指標](https://help.salesforce.com/s/articleView?id=analytics.tua_data_sdm_about_metrics.htm&type=5)

## 建立視覺效果與儀表板

**原因：**Tableau Next 是一個用於視覺分析的平台。視覺效果和儀表板對於分析 Tableau Next 中的資料至關重要。

如何完成

在本指南中，以單一步驟式章節來涵蓋視覺效果圖表與儀表板的建立過程過於複雜。通讀這些說明文件，瞭解如何在 Tableau Next 中構建功能豐富的視覺效果與儀表板。

- [在 Tableau Next 中建立富有見解的視覺效果](https://help.salesforce.com/s/articleView?id=analytics.tua_create_viz.htm)
    
    視覺效果是以圖表或圖形形式呈現資料。視覺效果是探索和分析資料的有效方式。在 Tableau Next 中，可以建置擁有豐富功能、篩選器、計算與動作的視覺效果。

- [使用 Tableau Next 建立有效的儀表板](https://help.salesforce.com/s/articleView?id=analytics.tua_create_dashboard.htm)
    
    Tableau Einstein 儀表板旨在透過提供所需所有關鍵資訊的清晰、直觀概觀簡化工作流程。無論是要追蹤效能指標、管理工作還是監視關鍵資料，儀表板都可以將所有內容集中在一個位置。

## 共用和內嵌資產

**為什麼：**與其他使用者共用您的工作區與資源。在 Lightning 頁面中內嵌 Tableau Next 指標與儀表板 。

如何完成

1. 與使用者共用 Tableau Next 資產
    
    1. 在工作區、儀表板、視覺效果或語意模型中按一下 「共用」。
    2. 在「管理存取權限」索引標籤中，輸入要共用的使用者名稱，然後選取該使用者。
    3. 如果是工作區，為該使用者選取「Viewer」或「編輯者」角色。只有 Viewer 角色可用於其他資產類型。
    4. 按一下「新增」。
    5. 按一下「完成」關閉該共用選項。
2. 在 Lightning 頁面中新增 Tableau Next 儀表板
    
    1. 在要內嵌儀表板的 Lightning 頁面中，按一下「設定」圖示，並選取「編輯頁面」。
    2. 從 Lightning 應用程式產生器元件選項板中，選取 Tableau Next 儀表板，並將該元件拖曳到該頁面中。
    3. 在元件屬性面板中，使用儀錶板下拉式清單選取要嵌入並設定其餘屬性的儀錶板。
    4. 內嵌元件後，儲存並啟動您的 Lightning 頁面。
3. 在 Lightning 頁面中新增 Tableau Next 儀表板
    
    1. 在要內嵌計量的 Lightning 頁面中，按一下「設定」圖示，並選取「編輯頁面」。
    2. 從 Lightning 應用程式產生器元件調色盤中，選取 Tableau Next 指標，並將該元件拖曳到該頁面中。
    3. 在元件屬性面板中設定屬性。
    4. 內嵌元件後，儲存並啟動您的 Lightning 頁面。

瞭解更多資訊：[共用與內嵌](https://help.salesforce.com/s/articleView?id=analytics.tua_deploy_share.htm&type=5)

## 完成！

恭喜！您已在 Tableau Next 中建立了分析內容。

## 資源

- [在 Tableau Next 工作區中分析資料](https://help.salesforce.com/s/articleView?id=analytics.tua_workspace_about.htm&type=5)
- [在 Tableau Next 工作區中新增資料](https://help.salesforce.com/s/articleView?id=analytics.tua_data_add.htm&type=5)
- [使用建議的關係建立關係](https://help.salesforce.com/s/articleView?id=analytics.tua_data_sdm_suggest_rel.htm)
- [啟用 Analytics 代理就緒情況](https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_agent_readiness_enable.htm)
- [在語意模型中構建資料](https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_data_model_builder.htm)
- [關於語意模型](https://help.salesforce.com/s/articleView?id=analytics.tua_data_sdm_about_models.htm)
- [在 Data 360 中為語意模型建立指標](https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_metrics_create.htm)
- [關於指標](https://help.salesforce.com/s/articleView?id=analytics.tua_data_sdm_about_metrics.htm&type=5)
- [在 Tableau Next 中建立富有見解的視覺效果](https://help.salesforce.com/s/articleView?id=analytics.tua_create_viz.htm)
- [使用 Tableau Next 建立有效的儀表板](https://help.salesforce.com/s/articleView?id=analytics.tua_create_dashboard.htm)
- [共用與內嵌](https://help.salesforce.com/s/articleView?id=analytics.tua_deploy_share.htm&type=5)