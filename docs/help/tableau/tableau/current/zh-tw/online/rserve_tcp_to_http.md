---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 51aa6daf0f2781dd9978a12307cb8a48ecc7b23ac730ed184e280d88d422f22f
title: 將 Rserve 連線從 TCP 移轉到 HTTP
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/online/rserve_tcp_to_http.md
canonical_url: https://help.tableau.com/current/online/zh-tw/rserve_tcp_to_http.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 559a3e306777fec0fd76fd83513a54ed9c194a2922e55bbc078b90006b4662b5
description: Migrate Rserve analytics extension connections from TCP to HTTP to get model calculations, the Function Explorer, and higher limits.
---
[跳至主要內容](#main-content)

# 將 Rserve 連線從 TCP 移轉到 HTTP

從 2026 年 10 月 開始，可以透過 HTTP 連線到 Rserve。在 2026 年 10 月 之前，Tableau 僅在傳輸層 (TCP) 與 Rserve 通訊。Rserve-by-HTTP 連線使用[分析擴充功能 API](https://tableau.github.io/analytics-extensions-api/)，因此具有與 TabPy 和其他分析擴充功能在 Tableau 中相同的優勢：

- 存取[模型計算](https://help.tableau.com/current/pro/desktop/zh-tw/r_connection_manage.htm#directly-query-external-analytics-models)和[函數總管](https://help.tableau.com/current/pro/desktop/zh-tw/r_connection_manage.htm#custom-functions-explorer-for-deployed-models)。
- 對擴充功能的簡單請求，速度最多可提升 10 倍。
- 承載限制從 6 MB 增加至 100 MB。
- 請求逾時從 30 秒增加到 60 分鐘。

**附註**：Rserve-by-TCP 沒有棄用日期，但最終 Rserve 將只能透過 HTTP 使用。若您現在移轉，就能立即享有 Rserve-by-HTTP 的優勢，而且日後無需採取任何動作。

移轉是一次性流程：

1. [步驟 1：為 Rserve 設定 HTTP 端點](#step1RserveHTTP)
2. [步驟 2：取代或更新 Rserve 連線](#step2RserveHTTP) - 任選其一：
    - **建立新的 Rserve HTTP 連線**。此方法可讓您在建立和測試新的 Rserve 連線時，不干擾現有連線。您需要逐一編輯工作簿以完成移轉。
    - **編輯現有 Rserve 連線，使其使用 HTTP**。此方法速度更快，但會自動更新所有使用現有連線的工作簿的連線。
3. （可選）[步驟 3：更新工作簿連線](#step3RserveHTTP) - 若您選擇建立新的 Rserve HTTP 連線，則需要更新使用舊連線的任何工作簿，以便它們使用新連線。

有關設定分析擴充功能的一般資訊，請參閱。[設定與分析擴充功能的連線](https://help.tableau.com/current/online/zh-tw/config_r_tabpy.htm)。。有關在工作簿中使用分析擴充功能的資訊，請參閱 _Tableau Desktop 和 Web 製作說明_中的[透過分析擴充功能傳遞運算式](https://help.tableau.com/current/pro/desktop/zh-tw/r_connection_manage.htm)。

## 對使用者的影響

Rserve 連線移轉到 HTTP 後，對作者和業務使用者應該幾乎沒有或完全沒有影響。除了效能可能更快以及可存取 「函數總管」之外，分析體驗不會變更。現有內容在其連線更新後會繼續運作。

## 步驟 1：為 Rserve 設定 HTTP 端點

若要將 Rserve 從 TCP 移轉到 HTTP，需要將現有 Rserve 連線取代為透過分析擴充功能 API 運作的連線。您可以使用任何方法，只要其實作分析擴充功能 API，特別是 `/info` 和 `/evaluate` 端點。

我們建議使用 [RestRserve](https://restrserve.org/)，也就是本節所述的方法。或者，您可以使用 [Posit Connect](https://docs.posit.co/connect/admin/integrations/tableau/)（先前稱為 RStudio Connect）作為 R 整合，但該方法需要變更現有工作簿。

有關使用 RestRserve 的範例，請參閱 Tableau 分析擴充功能 API GitHub 站台上的 [範例 - RestRserve](https://tableau.github.io/analytics-extensions-api/docs/ae_example_rserve.html "GitHub 上的 RestRserve 範例")。

## 步驟 2：取代或更新 Rserve 連線

新的 Rserve 連線預設使用 HTTP。若要在 HTTP 和 TCP 之間切換連線，請在 Rserve 連線對話方塊的右上角按一下使用 TCP或使用 HTTP。選項會根據設定的連線類型而變更。對於預設 HTTP 連線，對話方塊如下所示：

![「新的 Rserve HTTP 連線」對話方塊，具有「使用 TCP」連結（右上角），以及連線名稱、主機名稱、連接埠、使用者名稱和密碼欄位。](/tableau/current/zh-tw/online/zh-tw/Img/rserve-http-connection-dialog.png)

透過以下兩種方式之一切換至 HTTP Rserve 連線：

- **建立新連線**：建立以 Rserve 為連線類型的新連線（預設為 HTTP），同時保留現有 TCP 連線。
    
    使用此方法，可以透過一個或多個工作簿建立並測試新連線，以確保其運作符合預期。然後，需要將每個工作簿從舊連線切換至新連線。所有工作簿都更新為使用新連線後，可以刪除舊連線。
    
    有關詳情，請參閱[設定與分析擴充功能的連線](https://help.tableau.com/current/online/zh-tw/config_r_tabpy.htm#configure-analytics-extensions-settings)。
    
    或
- **就地編輯連線**：編輯現有 Rserve 連線，並按一下使用 HTTP，將其從 TCP 變更為 HTTP。
    
    使用此方法，可以透過編輯現有 Rserve 連線來快速更新所有工作簿。編輯後，任何使用現有連線的工作簿都會自動使用更新後的 HTTP 連線。
    
    **重要提示**：就地編輯連線會立即將使用該連線的每個工作簿切換至 HTTP。因此，在編輯現有連線之前，應該使用單一工作簿測試新的 HTTP 端點。

## 步驟 3：更新工作簿連線

若您建立了新連線而非編輯現有連線，請在測試以確保新 HTTP 連線運作正常後，更新每個使用 Rserve 分析擴充功能的工作簿中的連線。您可以按照 Desktop 和 Web 製作說明中中的步驟手動執行此動作，或者使用[更新工作簿的分析擴充功能](https://help.tableau.com/current/api/rest_api/zh-tw/REST/TAG/index.html#tag/Analytics-Extensions-Settings-Methods/operation/AnalyticsExtensionsService_updateWorkbookWithConnection) API 方法來自動執行此流程。