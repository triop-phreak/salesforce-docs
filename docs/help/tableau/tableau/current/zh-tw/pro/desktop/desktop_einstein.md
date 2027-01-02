---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: cc0d0c776792746bfd17d1e152d44fec007857237ba0696dd5c6a0b4e3087dba
title: 使用 Tableau Agent 建置檢視並探索資料
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/pro/desktop/desktop_einstein.md
canonical_url: https://help.tableau.com/current/pro/desktop/zh-tw/desktop_einstein.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f8fcc5b19b1bbe1f0b1546c0df33808787ec1593c3e0114e0dfa5787cf74cf48
description: Build views and explore data using the generative AI Tableau Agent in Tableau Desktop.
products:
  - Tableau Desktop
---
[跳至主要內容](#main-content)

# 使用 Tableau Agent 建置檢視並探索資料

> [!WARNING]
> 
> 自 2025 年 10 月 14 日起，Data Cloud 已更名為 Data 360。在此過渡期間，您可能會在我們的應用程式和文件中看到對 Data Cloud 的引用。雖然名稱已變更，但功能和內容保持不變。

_在 Tableau Desktop 版本 2025.1 及更高版本中支援。_

Tableau Agent 是一項生成式 AI 功能，在 Tableau Desktop、Tableau Cloud 和 Tableau Server（版本 2025.3 及更高版本）中可用，可幫助您在交談小幫手的幫助下發現見解。

使用 Tableau Agent，您可以：

- 瀏覽資料
- 建立視覺效果
- 建立和詮釋計算
- 對儀表板中的 Tableau Agent 進行設定。

連線到工作簿或資料來源，並使用自然語言執行視覺化分析。結合 Tableau Agent 與 Tableau UI 可更快獲得見解。有了 Tableau Agent，就不用再盯著空白畫布。

![Tableau Desktop 工作表，顯示 Tableau Agent 歡迎畫面。](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/tab_gai_desktop_welcome.png "索引標籤")

Tableau Agent 可以幫助完成以下工作：

- **快速開始分析**：Tableau Agent 可以根據資料提供分析問題建議
- **建構視覺效果**：「每位導演拍了多少部動作片？」
- **選擇最適合分析的圖表類型**：「顯示學生成績分佈」
- **執行時間序列分析**：「與上個月相比，哪個月的捐贈者數量增長最快？」
- **建立計算欄位**：「建立計算案件開啟日期和關閉日期之間的差異的欄位，並四捨五入到週」
- **詮釋計算**：「詮釋『實際發貨天數』的計算」
- **對資料進行篩選和排序**：「僅查看『鹹水』，並為我顯示有最小水箱選項的魚」

## 儀表板中的 Tableau Agent

儀表板中的 Tableau Agent 可讓儀表板使用者取得有關儀表板的摘要，或快速尋找見解。他們還可以使用自然語言提出有關其資料的深入研究問題。

**附註**：從版本 2026.3 開始，在 Tableau Desktop 中，只能對儀表板中的 Tableau Agent 進行設定。若要存取此功能，需要連線至具有 Tableau Cloud+ 或 Tableau+ 的 Tableau Cloud 站台（或 Tableau Cloud 試用站台），且必須開啟儀表板中的 Tableau Agent。連線至 Tableau Server 站台時，儀表板中的 Tableau Agent 不可用。若要使用儀表板中的 Tableau Agent 完整功能，請在 Web 上開啟儀表板。有關更多資訊，請參閱[儀表板中的 Tableau Agent](https://help.tableau.com/current/pro/desktop/zh-tw/dashboard_narratives_overview.htm)。

### 設定儀表板中的 Tableau Agent

若要允許儀表板使用者存取儀表板概觀、儀表板見解和儀表板問答功能，可以開啟或關閉每個功能。

**附註**：還必須授與他們「AI 存取」和「完整資料查詢」權限。將這些權限授與使用者後，所有功能都會預設開啟並在儀表板上可用。從版本 2026.3.1 開始，使用者也可以直接在 Tableau Agent 中請求權限。有關詳情，請參閱[權限](https://help.tableau.com/current/online/zh-tw/permissions.htm#DashboardAgent)。

儀表板中的 Tableau Agent 支援下列功能：

- **儀表板問答**：讓使用者使用自然語言提出「是什麼」和「為何」的問題。例如，「哪些被歸類為緊急護理的加州醫療機構，其平均等待時間超過 90 分鐘？」。「為何客戶 A 有大量的負利潤？」若使用者被授與「完整資料查詢」權限，此功能可讓使用者更深入地研究儀表板中的資料以及基礎資料來源。
- **儀表板概觀**：掃描儀表板中的視覺效果，並傳回摘要，以告知檢視者儀表板的內容。這有助於他們快速取得有關儀表板的內容，並確定儀表板是否適合他們。
- **儀表板見解**：根據儀表板中的視覺效果建立一組摘要見解。透過儀表板見解，儀表板取用者能夠在逐一查看視覺效果時快速專注於最重要的見解
    
    ![Tableau Agent 設定窗格。](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/tab_gai_dashboard_config_desktop_264.png)

作為儀表板作者，您也可以修改見解設定，以僅包含您希望儀表板見解功能納入考量的視覺效果。

![Tableau Agent 設定窗格，顯示包含或排除視覺效果的選項。](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/tab_gai_dashboard_config_desktop_included_viz_264.png)

有關更多資訊，請參閱使用 Tableau Agent 探索儀表板（測試版）

## Tableau Agent 與信任

（Tableau Cloud 中的）Tableau Agent 內建於 [Einstein 信任層](https://help.tableau.com/current/tableau/zh-tw/tableau_gai_einstein_trust_layer.htm)頂層，並繼承其所有安全性、控管與信任功能。與 Tableau Agent 互動時，傳送到大型語言模型 (LLM) 的資料和交談不會儲存到 LLM。不會使用任何客戶資料來訓練該模型。有關 Tableau 中的 AI、Einstein 信任層的更多資訊，請參閱 [Tableau 中的 AI](https://help.tableau.com/current/tableau/zh-tw/about_tableau_gai.htm)。

Tableau Server（版本 2025.3 及更高版本）中的 Tableau Agent 不會使用 Einstein 信任層。相反，您可以直接連線到大型語言模型提供者。有關詳細資訊，請參閱 [Tableau 中的 AI 和信任](https://help.tableau.com/current/tableau/zh-tw/tableau_gai_einstein_trust.htm)與[在 Tableau Server 站台中開啟 AI](https://help.tableau.com/current/server/zh-tw/sites_gai_server.htm)。

## Tableau Agent 計費注意事項

**附註**：從 2025 年 10 月開始，Tableau 中的 AI 不再耗用針對 AI 使用情況的 Einstein 請求點數。其他服務（例如 Data 360 服務）仍可能耗用其他類型的點數。Data 360 點數包括資料服務點數和 Flex 點數。耗用的點數類型和數量根據您為 Salesforce 組織選擇的點數模式而有所不同。有關更多資訊，請參閱 Salesforce 說明中心的 [Einstein 請求和 Flex 點數費率卡更新常見問題集](https://help.salesforce.com/s/articleView?id=005197697&type=1)以及[稽核和意見反應的計費注意事項](https://help.salesforce.com/s/articleView?id=ai.generative_ai_audit_feedback_usage_types.htm&type=5)。

在連線至 Tableau Cloud 的情況下使用生成式 AI 功能時，若在 Tableau 中的 AI 設定中使用 Einstein 資料收集和儲存（也稱為稽核線索）功能，則可能會耗用 Data 360 點數。有關詳情，請參閱 [Tableau 中的 AI 使用情況](https://help.tableau.com/current/tableau/zh-tw/tableau_gai_usage.htm)。

若您在連線到 Tableau Server 時使用生成式 AI 功能，則會連線到您組織自己的 LLM 提供者。請求不會經過 Einstein 信任層或產生任何關聯的計費。使用量會根據您特定的 LLM 提供者合約直接計費。有關詳情，請參閱[在 Tableau Server 站台中開啟 AI](https://help.tableau.com/current/server/zh-tw/sites_gai_server.htm)。

## Tableau Agent 入門指南

可以透過選取顯示旁邊工具列中的 Agent 圖示 ![Tableau Agent 圖示](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/tab_gai_desktop_agent_icon.png) 或從計算編輯器頂部列開啟 Tableau Agent。

只有在滿足以下條件時，圖示才會顯示或處於使用中狀態：

- **Tableau Cloud**：您擁有使用中網際網路連線，並已[登入](https://help.tableau.com/current/pro/desktop/zh-tw/sign_in_server.htm#tableau-cloud)已為 Web 製作開啟 Tableau Cloud+ 或 Tableau+ 以及 Tableau 中的 AI 的 Tableau Cloud 站台。還必須具有存取 Tableau Agent 的權限。有關詳細資訊，請參閱[為站台開啟 Tableau 中的 AI](https://help.tableau.com/current/online/zh-tw/setup_tabAI_site_setting.htm)。
    
    - 若您沒有具有 Tableau Cloud+ 或 Tableau+ 的 Tableau Cloud 站台，但想要試用 Tableau Agent 功能，您可以註冊 Tableau Cloud 免費試用版，其中包含 Tableau Agent 功能。要開始試用，請填寫此[表單](https://www.tableau.com/zh-tw/products/trial)，或聯絡您的客戶主管。
- **Tableau Server**（版本 2025.3 及更高版本）已登入 Tableau Server 站台，並且已設定並啟用 Tableau 中的 AI 以進行 Web 製作。有關詳情，請參閱[在 Tableau Server 站台中開啟 AI](https://help.tableau.com/current/server/zh-tw/sites_gai_server.htm)。
- 您位於資料表索引標簽上並連線到資料來源。
- Tableau Agent 不適用於故事。從版本 2026.3 開始，若連線到 Tableau Cloud，可以對儀表板中的 Tableau Agent 進行設定，但無法使用其他功能。連線至 Tableau Server 站台時，儀表板中的 Tableau Agent 不可用。有關更多資訊，請參閱[儀表板中的 Tableau Agent](https://help.tableau.com/current/pro/desktop/zh-tw/dashboard_narratives_overview.htm)。

建議將 Tableau Agent 用於資料擷取或基於檔案的資料，以提高效能。適用於視覺效果製作的 Tableau Agent 也可用於即時連線或具有 .hyper、.csv、.txt 和 .xlsx 檔案類型的已上傳檔案。目前不支援多維資料集。

若要深入瞭解 Tableau Agent 的功能以及如何取得最佳結果，請參閱[使用 Tableau Agent 探索資料](https://help.tableau.com/current/online/zh-tw/web_author_einstein.htm)和 [Tableau Agent 常見問題集](https://help.tableau.com/current/online/zh-tw/web_author_einstein_faq.htm)。