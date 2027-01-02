---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: cdc97458e3110da2520c1faa0d51e61aae3329b22248565559b0b21fc0044067
title: Tableau Pulse 中的見解平台與見解類型
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/online/pulse_insights_platform_insight_types.md
canonical_url: https://help.tableau.com/current/online/zh-tw/pulse_insights_platform_insight_types.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 30b6fd2bbf995efd88e0ad2509d99fc7cd226bc86603f0e223f4f526faa0d17c
description: Understand the insight types detected by Tableau Pulse.
products:
  - Tableau Cloud
---
[跳至主要內容](#main-content)

# Tableau Pulse 中的見解平台與見解類型

在 Tableau Pulse 中建立指標後會自動獲得 Tableau Pulse 為每個指標偵測的見解。Tableau Pulse 中的 Insights 平台可偵測指標的驅動程式、趨勢、貢獻者與異常值。它使用自然語言和視覺效果解釋主動標記並描述見解。每個指標會顯示其最重要見解。

Tableau Pulse 也會針對指標偵測到的各項洞察，自動呈現相關問題。這種引導式問答體驗可逐步揭示指標背景下的見解。依序點選與資料相關的建議問題後，系統會透過圖表顯示解答，並提供底層資料的相關見解。

有關詳細資訊，請參閱 [Tableau Pulse：透過自動化見解主動解答常見業務問題](https://www.tableau.com/zh-tw/blog/tableau-pulse-automated-business-insights)以及 [Tableau Pulse 如何透過問答方式實現 NLP，以增強每個人的能力](https://www.tableau.com/zh-tw/blog/how-tableau-pulse-approaches-nlp-with-qa)。

## Tableau Pulse 偵測到的見解類型

使用者通常會詢問的有關指標的問題可以分為眾所周知的分析模式：描述性、診斷性、預測性與規範性。

- 描述性問題：我的指標有什麼變化？
- 診斷問題： 為什麼會發生這種情況？
- 預測性問題：接下來可能會怎樣？
- 規定性問題：我該採取什麼動作？

Tableau Pulse 中的 Insights 平台專注於幫助使用者回答有關其指標的基本描述性問題，例如：

- 自上一階段或去年同一階段以來，指標值有多少變化？
- 隨時間變化的指標趨勢如何？
- 維度的哪些成員對指標值的貢獻最大？
- 還有哪些維度正在將指標值推向有利的方向？

Tableau Pulse 中的見解可以提醒使用者 Tableau Pulse 指標中隱藏的變更或異常，以便更好地診斷問題。例如：

- 指標值是否高於或低於正常值？
- 度量值是否異常集中在某個維度的少數實體？
- 該指標的趨勢最近是否有變化？
- 是否有影響指標值的異常大記錄或異常值？

## Tableau Pulse 中的見解類型

Tableau Pulse 中使用下列見解類型：

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 40%;"><col style="width: 40%;"></colgroup><tbody class="table--plain"><tr><td><b>見解類型</b></td><td><b>描述</b></td><td><b>可設定？</b></td></tr><tr><td><p>時段對比變更</p></td><td><p>顯示兩個時間段之間指標的變化。</p><p>這種見解作為每個指標的一部分顯示。</p></td><td><p>預設始終為開啟狀態</p><p>Tableau Pulse 將時段對比變更見解視為見解摘要。</p></td></tr><tr><td>關聯性指標（需要 Tableau+ 授權版本）</td><td>根據考慮進行關聯性的候選指標顯示兩個指標之間的關係。</td><td>可以在指標定義設定的見解索引標籤中開啟或關閉。需要選取最多五個可能的候選關聯性，以便與單個指標定義進行比較。有關詳情，請參閱<a href="https://help.tableau.com/current/online/zh-tw/pulse_create_metrics.htm#configure-insights" target="_blank" class="xref">設定見解</a>。</td></tr><tr><td><p>記錄層級極端值</p></td><td><p>在一段時間內指標的列層級值內容中顯示指標的極高或極低值。</p></td><td><p>可以在指標定義設定的見解索引標籤中開啟或關閉。需要選取記錄識別碼欄位。有關詳情，請參閱<a href="https://help.tableau.com/current/online/zh-tw/pulse_create_metrics.htm#configure-insights" target="_blank" class="xref">設定見解</a>。</p></td></tr><tr><td><p>預測（需要 Tableau+ 授權版本）</p></td><td><p>顯示期間剩餘時間內指標的預期值，以及預測信心區間。預測是根據歷史指標資料計算得出的，並且只有在 Tableau Pulse 對預測有信心時才會顯示在指標的概觀圖表中。預測信心受資料品質、變異數和最近以及要預測的日期範圍數量的影響。可以使用指標的見解探索頁面上的詢問按鈕查看低信心預測。</p></td><td><p>可以在指標定義設定的見解索引標籤中開啟或關閉。</p></td></tr><tr><td><p>目前趨勢</p></td><td><p>顯示目前趨勢，以傳達指標值的變更率、方向與波動情況。</p></td><td><p>可以在指標定義設定的見解索引標籤中開啟或關閉。</p></td></tr><tr><td><p>趨勢變化通知</p></td><td><p>顯示與目前趨勢明顯不同的新趨勢。這種見解可交流指標值的變化率、方向與波動。</p></td><td><p>可以在指標定義設定的見解索引標籤中開啟或關閉。</p></td></tr><tr><td><p>意外值</p></td><td><p>顯示給定時間範圍內的指標值何時高於或低於基於該指標的歷史觀察結果的預期範圍。</p></td><td><p>可以在指標定義設定的見解索引標籤中開啟或關閉。</p><p>關閉此見解可隱藏意外值見解的文字描述和預期範圍（圖表中的藍色陰影帶）。</p><p>Tableau Pulse 會針對見解摘要考慮意外值見解。</p></td></tr><tr><td><p>目標和閾值細分</p></td><td><p>在指標的細分圖表上顯示目標進度或閾值。</p></td><td><p>可以在指標定義設定的見解索引標籤中開啟或關閉。</p></td></tr><tr><td><p>目標進度（需要 Tableau+ 授權版本）</p></td><td><p>顯示具有總和或計數彙總的指標是否有望在期間結束前實現其目標。需要開啟預測見解。</p></td><td><p>可以在指標定義設定的見解索引標籤中開啟或關閉。如果關閉預測見解，則目標進度見解也會關閉。</p></td></tr><tr><td><p>主要驅動者</p></td><td><p>顯示與該指標中觀察到的變更方向相同的變更最大的維度成員值。</p></td><td><p>可以在指標定義設定的見解索引標籤中開啟或關閉。</p></td></tr><tr><td><p>主要抑制者</p></td><td><p>顯示與觀察到的指標變化相反方向變化最大的維度成員的值。</p></td><td><p>可以在指標定義設定的見解索引標籤中開啟或關閉。</p></td></tr><tr><td><p>集中貢獻警示（危險的壟斷）</p></td><td><p>顯示少數維度成員對指標的貢獻佔多數（50% 或以上）時的情況。</p></td><td><p>可以在指標定義設定的見解索引標籤中開啟或關閉。</p></td></tr><tr><td><p>貢獻較多者</p></td><td><p>顯示在給定時間範圍內指標的維度最高值。</p><p>貢獻較多者是在指定時間範圍內彙總中對範圍指標值的貢獻排名前 N 名的維度成員。</p></td><td><p>預設始終為開啟狀態</p><p>Tableau Pulse 使用貢獻較多者見解指標進行細分。</p></td></tr><tr><td><p>貢獻較少者</p></td><td><p>顯示在給定時間範圍內指標的維度中的最低值。</p><p>貢獻較少者是在指定時間範圍內彙總中對範圍指標值貢獻排名倒數 N 名的維度成員。</p></td><td><p>可以在指標定義設定的見解索引標籤中開啟或關閉。</p></td></tr></tbody></table>

## Tableau Pulse 如何產生與維持可信任的見解

以下是 Insights 平台產生使用者可以信任自動化業務見解的幾種方法：

- Tableau Pulse Insights Service 首先使用標準化、確定性統計模型偵測用於保證準確之指標的事實。這些事實在產生見解時充當基本事實。
- 所產生的每個見解都僅限於發出請求使用者的資料安全上下文（例如 RLS 設定）。這種方法可確保使用者只能看到他們有權查看的資料。
- 分析師可以啟用或停用針對指標偵測到的不同見解，以便控制向使用者提供的內容。

Tableau Pulse 整合這一切整合內容的方式如下：Insight 平台統計服務使用正在追蹤或檢視的指標的分析上下文執行自動統計分析，產生有關指標的事實。這些事實可使用使用者的資料安全上下文回答不同的問題。

見解摘要是使用基於統計事實的自然語言產生。最相關的事實由 Tableau 中的 AI 處理。這些事實是作為情境化語言產生的基本事實使用。為某個站台啟用 Tableau 中的 AI 後，產生的結果事實會捆綁在一起，並在整個 Tableau Pulse 的多個功能中作為見解摘要顯示。

## Insights 平台如何確定相關性

為減少噪音，Tableau Pulse 僅顯示最相關、最有用的見解，並避免顯示噪音或假性發現。Insight 平台會考慮以下因素，以確保使用者看到的見解相關且有用：

- **見解的分析上下文是根據 Tableau Pulse 計量定義。**與在資料中的所有欄位中尋找見解的其他解決方案不同，Insights 平台將其分析限制為由分析師策劃的指標定義所引用的測量和維度。此外，產生見解時，僅考慮正在查看或關注的指標使用者的篩選上下文。
- **根據對計量的影響對見解進行排名**。Insights 平台偵測到的每個事實都會根據其對指標值的影響進行評分。僅首先返回被確定為對指標值最具統計影響力的事實。
- **回饋進一步個人化見解**。使用者可以對他們看到的見解提供贊成或反對回饋意見，以表明這些見解是否有用。該見解平台可從中學習，進一步個人化為使用者顯示的見解類型。
    
    **附註**：為 Tableau 網站開啟個人化見解排名站台設定時，使用者可以對見解提供贊成或反對的回饋。預設會開啟此設定。有關更多資訊，請參閱[關閉個人化見解排名](https://help.tableau.com/current/online/zh-tw/pulse_set_up.htm#PersonalizedInsightRankingSet)。

組合應用時，這些因素可確保在針對某個計量所偵測到的所有見解中，只會在 Tableau Pulse 中為使用者顯示那些最有用的見解。

## Tableau中的 AI 如何醒目提示 Tableau Pulse 中的見解

開啟 Tableau 站台設定中所需的 AI 後，Tableau Pulse 會以自然語言摘要和交談式資料探索體驗的形式呈現見解。

### 突顯興趣指標的見解摘要

啟用見解摘要，且您追蹤兩個以上指標時，Tableau Pulse 會提供總覽畫面，協助您檢視所有指標的最新見解。此見解摘要會在摘要頂部與 Tableau Pulse 首頁顯示。有關啟用見解摘要的資訊，請參閱[啟用指標見解摘要](https://help.tableau.com/current/online/zh-tw/pulse_set_up.htm#pulse-insight-summaries)。

Tableau Pulse 會查看追蹤的指標，並利用 Tableau 中的 AI 總結最重要的變更。「時段對比變更」與「意外值」是見解摘要中考慮的見解類型。

見解摘要使用大型語言模型以簡單的語言提供個人化概觀。Tableau 中的 AI 建立在 Einstein 信任層之上，這意味著它能夠在不損害資料安全性和隱私權的情況下，提供可信任、合乎道德且開放的 AI 驅動體驗。有關 Tableau AI 的詳情，請參閱 [適用於 Tableau Pulse 的 Tableau 中的 AI](https://help.tableau.com/current/online/zh-tw/pulse_set_up.htm#tableau-ai) 與 [適用於 Tableau 的 Einstein Generative AI](https://help.tableau.com/current/tableau/zh-tw/about_tableau_gai.htm)。

### Pulse 中的 Tableau Agent 會針對多組指標呈現相關見解

啟用 Pulse 中的 Tableau Agent 後，此功能會顯示於 Tableau Pulse 首頁，適用依資料來源、定義或時間範圍分組的指標。選取一個問題即可進入一個頁面，其中包含關鍵見解、相關視覺化效果、來源參考和建議的後續問題。由於它由 Tableau 中的 AI 提供支援，因此可以用自己的語言提出問題以獲得與資料相關的自然語言答案。

Pulse 中的 Tableau Agent 是 Tableau+ 功能，必須在 Tableau Cloud 站台設定中開啟。有關詳情，請參閱[在 Tableau Pulse 中提出問題並探索見解](https://help.tableau.com/current/online/zh-tw/pulse_ask_discover_qa.htm)和[開啟 Pulse 中的 Tableau Agent](https://help.tableau.com/current/online/zh-tw/pulse_set_up.htm#tableau-enhancedQA-discover)。