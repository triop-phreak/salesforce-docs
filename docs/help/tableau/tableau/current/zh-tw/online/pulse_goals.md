---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1873cb35b026c30e7b5cc2ea651635ca3c28efa12b22ee5ae6497f628e33e8e8
title: 使用 Tableau Pulse 設定手動目標和閾值
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/online/pulse_goals.md
canonical_url: https://help.tableau.com/current/online/zh-tw/pulse_goals.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9c1addf6d4b88d0dc095d3bdb42c7a8aa6eea226207aff931e761180a4932c89
description: Set manual goals and thresholds to track metric performance in Tableau Pulse.
products:
  - Tableau Cloud
---
[跳至主要內容](#main-content)

# 使用 Tableau Pulse 設定手動目標和閾值

Tableau Pulse 可讓您在工作地點透過電子郵件或 Slack 追蹤重要指標並接收更新。如果在 Tableau Pulse 中設定目標或閾值，則可以追蹤相對於該值的指標表現。對於目標，Tableau Pulse 會顯示指標朝向目標值的進度。如果開啟目標見解的速度，還可以查看指標是否有望在期間結束前達到目標。對於閾值，Tableau Pulse 會顯示指標與閾值的距離。

在 Tableau Pulse 中定義目標和閾值有兩種方法：作為資料來源的一部分或手動。資料來源目標和閾值是根據指標定義設定的。這些目標和閾值依賴資料來源中的欄位來顯示可篩選的動態值。要了解資料來源目標和閾值，請參閱[設定資料來源目標和閾值](https://help.tableau.com/current/online/zh-tw/pulse_create_metrics.htm#ds-goal)。

手動目標或閾值是根據單一指標設定，並且是一個單一的靜態數字。如果在具有資料來源目標或閾值的指標上設定手動目標或閾值，則手動值將覆寫資料來源值。檢視指標的任何人都可以看到您建立的手動目標或閾值。

## 建立手動目標或閾值

建立手動目標或閾值時，它是基於應套用於目前指標的篩選器。例如，本月至今的指標有每月目標值。

1. 開啟電子郵件或 Slack 摘要，或 Tableau Pulse 首頁中的指標。
2. 從右上角選取「動作」功能表 (...)。
3. 選取設定目標或閾值。如果存在資料來源目標或閾值，則選項為覆寫目標或閾值。
4. 對於類型，選擇設定目標還是閾值。
5. 輸入值。可以輸入正數、負數或 0。
6. 如果要設定閾值，對於不利範圍，選取高於或低於閾值是不利的。不利範圍在指標圖表上顯示為紅色陰影。當彙總指標值跨越到此範圍時，追蹤者會收到通知。如需詳情，請參閱[取得 Tableau Pulse 通知](https://help.tableau.com/current/online/zh-tw/pulse_alerts.htm)。
7. 要變更目標或閾值的標籤，請在**自訂目標標籤**下輸入名稱。在目標進度指標、圖表和見解中顯示此自訂標籤。
8. 選取「儲存」。

建立手動目標或閾值後，可以在 Tableau Pulse 摘要和 Tableau Pulse 首頁上看到它。

![Tableau Pulse 指標已達到 30.0k 目標的 53.6%。距離實現這一目標還有 9 天。](/tableau/current/zh-tw/online/zh-tw/Img/Pulse_goals.png)

若要變更數值，請返回「見解探索」頁面，選取「動作」功能表 (...)，然後選取「編輯目標或閾值」。也可以從「設定手動目標或閾值」對話方塊中選取「刪除」。編輯或刪除會變更所有遵循該指標的使用者的目標或閾值。

## 管理誰可以建立、編輯或刪除手動目標或閾值

預設情況下，所有使用者都可以建立、編輯和刪除手動目標和閾值。如果有權編輯指標定義，則可以限制誰可以修改手動目標和閾值。有關指標定義的權限設定的資訊，請參閱[限制對定義和手動目標及閾值的編輯](https://help.tableau.com/current/online/zh-tw/pulse_create_metrics.htm#edit-permissions)。

## 了解限制

無法為篩選到上一個完整期間的指標設定手動目標或閾值。這包括日期範圍為昨天、上週、上個月、上個季度和去年的指標。

如果編輯指標定義，則基於該定義的所有指標也會更新。例如，如果編輯定義以使用不同的度量或時間維度，則現有的手動目標和閾值將保留，即使指標資料可能已變更。檢查任何預先存在的手動目標或閾值，以確認它們對於更新後的指標資料仍然有意義。