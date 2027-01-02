---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6e1fdcd171fe934201b20f543b23a503a13bd12456e51a5d080e555f723f5bd4
title: 試用 Pulse 中的 Tableau Agent
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/online/tableau_gai_trial.md
canonical_url: https://help.tableau.com/current/online/zh-tw/tableau_gai_trial.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e4279083b281e75ffb26e5ba599f87153612ba2b585461a564431e50ba48ecb4
description: Try Tableau Agent in Pulse for a limited time on an existing Tableau Cloud site.
products:
  - Tableau Cloud
---
[跳至主要內容](#main-content)

# 試用 Pulse 中的 Tableau Agent

**附註：**增強型問答（探索）已重新命名為 Pulse 中的 Tableau Agent。功能保持不變。只有名稱已變更。您會在即將發佈的版本中看到名稱變更。

Try AI 是為現有 Tableau Cloud 站台提供的 60 天精選 Tableau Agent 功能試用。此試用包含 Pulse 中的 Tableau Agent。使用 Pulse 中的 Tableau Agent，使用者可以透過交談的方式探索指標群組並取得見解。在試用期間，使用者可以提出的問題數量沒有限制。有關 Pulse 中的 Tableau Agent 的詳情，請參閱[在 Tableau Pulse 中提出問題並探索見解](https://help.tableau.com/current/online/zh-tw/pulse_ask_discover_qa.htm)。

試用結束後，Pulse 中的 Tableau Agent 需要 Tableau+ 授權版本。試用期結束後，請聯絡您的銷售代表購買 Tableau+ 授權版本，並為您的使用者提供繼續存取權限。

「試用 AI」是在現有 Tableau 站台上測試 Pulse 中的 Tableau Agent 的唯一方法。Try AI 不包括其他 Tableau 中的 AI 功能存取，比如 Web 製作中的 Tableau Agent 或儀表板中的 Tableau Agent。測試這些 Tableau 中的 AI 功能的唯一方法是試用新的 Tableau Cloud 站台。無法在現有 Tableau 站台上測試這些功能。有關詳情，請參閱[透過 Tableau Cloud 新站台試用開啟 Tableau 中的 AI](https://help.tableau.com/current/online/zh-tw/setup_tabAI_site_setting.htm#GenAI_trial)。

Tableau Pulse 的兩個額外 Tableau 中的 AI 功能是見解摘要和提問時的語意配對。這些功能無需 Tableau+ 授權版本即可使用，因此您不需要 Try AI 來開啟它們。

## Tableau 中的 AI 如何保護您的資料

Pulse 中的 Tableau Agent 建置於 Salesforce Einstein 信任層之上，可確保您的資料安全。此外，Pulse 中的 Tableau Agent 使用 Azure OpenAI 來確保資料常駐和地理擴充。Einstein 信任層可偵測敏感資料（例如個人識別資訊 (PII)），並在向大型語言模型 (LLM) 傳送提示之前自動遮罩這些 PII。LLM 提供者不會保留您的資料不會或用於訓練 LLM。要了解有關 Tableau 中的 AI 如何保護資料的詳情，請參閱 [Tableau中的 AI 與資料使用、](https://help.tableau.com/current/tableau/zh-tw/tableau_gai_data.htm)[Tableau 與 Trust 中的 AI](https://help.tableau.com/current/tableau/zh-tw/tableau_gai_einstein_trust.htm)，以及 [Tableau 與 Einstein 信任層中的 AI](https://help.tableau.com/current/tableau/zh-tw/tableau_gai_einstein_trust_layer.htm) 。

Einstein 信任層會收集提示和回應資料以及意見反應資料。此資訊會安全地儲存在 Salesforce Data 360 中以供稽核之用，但不會與 LLM 提供者共用。要瞭解 Einstein 信任層收集的資料，請參閱 [關於生成式 AI 稽核和意見反應資料](https://help.salesforce.com/s/articleView?language=zh_TW&id=ai.generative_ai_feedback_about.htm&type=5)。

## 開始試用 Pulse 中的 Tableau Agent

開始試用前，請確保您的站台上已設定 Tableau Pulse。要瞭解如何開啟 Tableau Pulse，請參閱[為 Tableau Pulse 設定站台](https://help.tableau.com/current/online/zh-tw/pulse_set_up.htm)。

試用開始後無法暫停。即使您關閉 Pulse 中的 Tableau Agent 或完全關閉 Tableau Pulse，試用仍會繼續執行。

1. 在 Tableau Cloud 瀏覽窗格上，選取「設定」。
2. 在 Tableau 中的 AI > Try AI 下，選取 開始免費試用。開始該試用會為您的站台開啟 Pulse 中的 Tableau Agent 以及 Tableau Prep 中的 Tableau Agent。有關 Tableau Prep 中 Tableau Agent 的詳細資訊，請參閱[Tableau Agent 入門](https://help.tableau.com/current/prep/zh-tw/prep_einstein.htm#launch-tableau-agent)。
3. 在頁面的頂端，選取「儲存」。

試用版不需要進一步的設定。Tableau 中的 AI 由 Salesforce 中的 Einstein 生成式 AI 提供支援，但在試用期間無需將 Tableau 站台連線到 Salesforce。試用版會自動連線到共用的 Salesforce 組織，這與 Tableau Pulse 見解摘要的支援方式相同。

### 試用版結束後的後續步驟

試用結束後，使用者將無法再存取 Pulse 中的 Tableau Agent。若使用者與包含指向 Pulse 中的 Tableau Agent 連結的舊電子郵件摘要進行互動，這些連結將不再啟動 Pulse 中的 Tableau Agent。在試用期間，Pulse 中的 Tableau Agent 回答問題時，它會自動建立指標並建議使用者追蹤這些指標。使用者仍保留對試用期間建立的任何指標的存取權限。

可以購買 Tableau+ 授權版本，讓您的使用者繼續存取 Pulse 中的 Tableau Agent。若您已購買 Tableau+ 授權版本，系統將為您佈建一個專用 Salesforce 組織，用於支援 Pulse 中的 Tableau Agent。此時，您會將 Tableau 站台連線到專用的 Salesforce 組織。有關在試用後設定 Salesforce 組織並將其連線到 Tableau 的資訊，請參閱 [為 AI 設定 Tableau Cloud 站台](https://help.tableau.com/current/online/zh-tw/setup_tabAI_site_setting.htm#GenAI_config_SF_Tab)。

## 將試用版限制為特定使用者群組（可選）

預設情況下，站台上的所有使用者都可以使用 Pulse 中的 Tableau Agent。若您只想讓部分使用者能夠測試 Pulse 中的 Tableau Agent，請將存取權限限制在特定的使用者群組。

1. 從 Tableau Cloud 導覽窗格中，選取「設定」。
2. 在「Tableau 中的 AI > 按功能列出的 AI 設定」下，選取適用於 Pulse 中的 Tableau Agent：透過對話式分析，揭示更深層的見解的「動作 」（...）功能表。
3. 選取「使用者存取」。
4. 選取要限制存取的使用者群組，然後選取「套用」。
5. 在頁面的頂端，選取「儲存」。

## 加入您的使用者

為了讓使用者充分利用 Pulse 中的 Tableau Agent，請確保他們追蹤的是可以探索的指標，並可幫助他們瞭解可以提出的問題類型。

- 有關檢視者如何建立指標定義與指標的資訊，請參閱[使用 Tableau Pulse 建立指標](https://help.tableau.com/current/online/zh-tw/pulse_create_metrics.htm)。
- 有關將追蹤者新增至指標的資訊，請參閱 [管理追蹤者](https://help.tableau.com/current/online/zh-tw/pulse_create_metrics.htm#Manage)。
- 有關如何存取 Pulse 中的 Tableau Agent 的資訊，請參閱[使用 Pulse 中的 Tableau Agent 探索指標群組](https://help.tableau.com/current/online/zh-tw/pulse_ask_discover_qa.htm#Explore)。
- 有關 Pulse 中的 Tableau Agent 可以回答的問題類型，請參閱 [Pulse 中的 Tableau Agent 範例問題](https://help.tableau.com/current/online/zh-tw/pulse_ask_discover_qa.htm#example-questions)。