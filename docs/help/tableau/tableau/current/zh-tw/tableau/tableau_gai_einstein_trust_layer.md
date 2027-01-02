---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5d22b525e466f5de7f53726e8376fdde2c3289f28066cfbf6b459ec3a6961581
title: Tableau 中的 AI 與 Einstein Trust Layer 中的 AI
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/tableau/tableau_gai_einstein_trust_layer.md
canonical_url: https://help.tableau.com/current/tableau/zh-tw/tableau_gai_einstein_trust_layer.htm
source_site: help.tableau.com
content_type: documentation
content_hash: edde5038137dd3206be0674efd02b755297e59d275e86f133a921bb7f6f29a13
description: Details the six Einstein Trust Layer security controls protecting customer data in Tableau Cloud AI features.
products:
  - Tableau Cloud
---
[跳至主要內容](#main-content)

# Tableau 中的 AI 與 Einstein Trust Layer 中的 AI

> [!WARNING]
> 
> 自 2025 年 10 月 14 日起，Data Cloud 已更名為 Data 360。在此過渡期間，您可能會在我們的應用程式和文件中看到對 Data Cloud 的引用。雖然名稱已變更，但功能和內容保持不變。

如今，將公司機密與客戶資料託付給生成式 AI，同時平衡生成式 AI 的優勢仍然是一個挑戰。Einstein Trust Layer 是內建於 Salesforce 平台的安全 AI 架構。它包括一組協定、安全技術以及資料和隱私控制，用於在探索生成式 AI 解決方案時確保公司安全。

Tableau 中的 AI 內建於 Einstein 信任層頂層，並繼承了其所有安全性、管理與信任功能。

<table style="width: auto;" class="table--stripes"><colgroup><col style="width: 158px;"><col></colgroup><tbody><tr><td><p><img src="https://help.tableau.com/current/tableau/zh-tw/Img/trust_layer_zero_data_retention_GAI.png" alt="零資料保留"></p></td><td><p><b>零資料存留原則</b></p><p>協力廠商 LLM 不會存留您的資料。我們與 Open AI 和 Azure Open AI 合作執行零資料存留原則。</p><ul><li><p>沒有資料會用於 LLM 模型訓練或產品改進。</p></li><li><p>不會在 Tableau 之外存留任何資料。</p></li><li><p>沒有人會查看傳送給 LLM 的資料。</p></li></ul></td></tr><tr><td><img src="https://help.tableau.com/current/tableau/zh-tw/Img/trust_layer_secure_data_retrieval_GAI.png" alt="安全資料擷取"></td><td><p><b>配備安全資料擷取功能的動態接地</b></p><ul><li><p>Tableau 資料中的相關資訊將與提示合併以提供上下文。</p></li><li><p>根據執行提示的使用者的權限對 Tableau 資料進行安全資料擷取，以便為提示提供基礎。</p></li><li><p>合併來自 Tableau 資料來源的基礎資料後，安全資料擷取會保留所有標準 Tableau 基於角色的使用者權限和欄位層級安全控制。</p></li></ul></td></tr><tr><td><img src="https://help.tableau.com/current/tableau/zh-tw/Img/trust_layer_prompt_defense_GAI.png" alt="及時防禦"></td><td><p><b>及時防禦</b></p><ul><li><p>系統原則有助於限制幻覺並降低 LLM 產生意外或有害輸出的可能性。</p></li><li><p>LLM 不會執行任何計算已產生分析答案。</p></li><li><p>不同的生成式 AI 功能與用例的系統原則可能會有所不同。</p></li></ul></td></tr><tr><td><img src="https://help.tableau.com/current/tableau/zh-tw/Img/trust_layer_data_masking_GAI.png" alt="資料遮罩"></td><td><p><b>基於模式的資料遮罩</b></p><ul><li><p>向 LLM 傳送提示前會偵測並遮罩敏感資料。</p></li><li><p>資料遮罩支援多個區域和語言。</p></li></ul><p>有關資料遮罩的詳情，請參閱 Salesforce 說明中的 <a href="https://help.salesforce.com/s/articleView?id=sf.generative_ai_trust_lang_region.htm&amp;type=5" target="_blank">Einstein 信任層區域語言支援</a>與<a href="https://help.salesforce.com/s/articleView?id=sf.generative_ai_mask_select.htm&amp;type=5" target="_blank">選取要遮罩的資料</a>。</p></td></tr><tr><td><img src="https://help.tableau.com/current/tableau/zh-tw/Img/trust_layer_toxicity_GAI.png" alt="毒性評分"></td><td><p><b>毒性評分</b></p><ul><li><p>Einstein Trust Layer 對內容的毒性進行評分。</p></li><li><p>記錄毒性分數並儲存在資料雲端中作為稽核記錄的一部分。</p></li></ul></td></tr><tr><td><img src="https://help.tableau.com/current/tableau/zh-tw/Img/trust_layer_auditing_GAI.png" alt="稽核"></td><td><b>稽核</b><p>僅適用於 Tableau+</p><ul><li><p>會在 Data Cloud 中儲存提示、回應與信任訊號。</p></li><li><p>回饋意見可用於改進提示範本。</p></li><li><p>提供預先建置的報告與儀表板以供分析。</p></li></ul><p>有關稽核記錄的詳情，請參閱 Salesforce 說明中的 <a href="https://help.salesforce.com/s/articleView?id=sf.generative_ai_feedback.htm&amp;type=5" target="_blank">Einstein 稽核與回饋資料</a>。</p></td></tr></tbody></table>