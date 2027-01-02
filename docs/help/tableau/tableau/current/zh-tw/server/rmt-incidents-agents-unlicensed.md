---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: cca067b596983f43174438906b151e7ba940e53a635160124ea5eee6bc75db58
title: 代理程式事件
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server/rmt-incidents-agents-unlicensed.md
canonical_url: https://help.tableau.com/current/server/zh-tw/rmt-incidents-agents-unlicensed.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1e703826e9a15dc69d646d3e0b1b61e537b3f02338fbe6b879e7d775867c755d
description: Understand and resolve RMT agent incidents such as unlicensed agents.
products:
  - Tableau Advanced Management
---
[跳至主要內容](#main-content)

# 代理程式事件

[未經授權的代理程式](#Agents)（嚴重）

[不相容的代理程式版本](#Incompat)（嚴重）

[代理訊息佇列憑證變換失敗](#MQCredFail)（嚴重）

[代理程式停機](#Agent)（警告）

為了致力於符合本公司平等的價值觀，我們盡可能變更了非包容性術語。由於在某些地方變更字詞可能會導致重大變更，因此我們保留現有字詞：因此，您可能會繼續在 CLI 命令和選項、安裝程式資料夾、組態檔和其他執行個體中看到這些術語。有關詳情，請參閱[關於 Tableau 說明](https://help.tableau.com/current/tableau/zh-tw/about-tableau-help.htm)。

## 未經授權的代理程式

_未經授權的代理程式_事件會由系統記錄為嚴重事件，只要我們偵測到您的 Tableau Server 未經正確授權使用 Tableau Resource Monitoring Tool 就會如此記錄。

若要使用 Resource Monitoring Tool 監視您的 Tableau Server，您的 Tableau Server 必須獲得 Tableau Advanced Management 的授權。

代理程式將不再於未授權狀態下收集資料，也不再傳送資料至 RMT 伺服器。不過，您可以繼續看到先前當環境經正確授權時所收集的資料。

若要解決此問題，需使用 Advanced Management 授權 Tableau Server。有關詳情，請參閱[关于 Tableau Server 中的 Tableau Advanced Management](https://help.tableau.com/current/server/zh-tw/itm_intro.htm) 。

**附註：**將有效授權新增至 Tableau Server 後，最多可能需要一個小時才會清除事件。

還有其他原因可能導致 **Agents Unlicensed** 事件：

- Tableau Server API 認證可能不正確。在環境設定頁面中，確認使用者名稱和密碼正確無誤，以及所使用的帳戶在 Tableau Server 上具有伺服器管理員角色。
- 無法連線至 Tableau Server REST API。確認已在 Tableau Server 上啟用 REST API，且 Tableau Server 執行中。
    
    若要解決 REST API 連線問題，請從「**Admin**」功能表中選擇「**Environments**」，對要修改的環境按一下「**Edit Environment**」，在「**Environment Details**」索引標籤中，按一下頁面右側「**Tableau Server REST API**」部分中的「**Test Connection**」按鈕。
- RMT 伺服器無法連線到 Tableau Server，可能是因為網路連線或類似問題。

## 不相容的代理程式版本

當環境中的一或多個代理程式版本 RMT 伺服器版本不相容時，代理程式不相容事件將被記錄為嚴重事件。

要解決此問題，需要確保代理程式的版本與當前 RMT 伺服器版本相容。

請使用以下任一步驟來解決這個問題：

- 我們建議 RMT 伺服器和所有代理程式使用相同的版本。

- 如果代理程式的版本早於最低相容版本，則必須至少將代理程式升級到事件報告中列出的最低相容版本。
- 如果代理程式的版本高於 RMT 伺服器版本，我們建議您也將 RMT 伺服器升級到相同的更高版本。您可能需要升級其他代理程式，具體取決於它們當前所在的版本。

### 升級代理程式：

使用以下步驟來升級代理程式：

1. 下載代理安裝程序並將其複製到需要升級代理程式的 Tableau 伺服器節點。代理程式應與 RMT 伺服器的版本相同，或使用與 RMT 伺服器版本相容的版本。事件詳細資訊提供了最低相容版本。
2. 使用以下命令在所有代理程式上停止 Tableau Resource Monitoring Tool 代理程式服務：
    
    `rmtadmin stop --agent`
3. 在需要升級的代理程式上執行代理程式安裝程式。
    
    **附註：**如果您使用非預設位置，請按一下 EULA 頁面上的 **Customize** 提供自訂安裝位置。Tableau 建議使用 _\\Tableau\\Tableau Resource Monitoring Tool_ 作為安裝代理程式的位置。非預設位置範例：**D:\\Tableau\\Tableau Resource Monitoring Tool**。
4. 確認代理程式正在執行並已升級。您可以巡覽到**「管理」**\->**「環境」**\->**「編輯環境」**\->**「伺服器」**索引標籤來查看 Tableau 伺服器節點的完整清單和代理的狀態。

### 升級 RMT 伺服器

如果一或多個代理程式在更高版本上，請升級 RMT 伺服器。

使用以下步驟來升級 RMT 伺服器：

1. 在瀏覽器中登入 Resource Monitoring Tool，並在開始升級前確認運作正常。
2. 將 RMT 伺服器安裝程式複製到安裝 RMT 伺服器的機器上。
3. 停止所有代理程式的Tableau Resource Monitoring Tool**代理程式** Windows 服務。
4. 停止 Tableau Resource Monitoring Tool RMT 伺服器上的 Windows 服務。
    
    **附註：**服務停止後，最佳作法是查看是否有任何 Resource Monitoring Tool 程序在停止服務後執行：即任何使用 tabrmt-agent 或 tabrmt-master 的程序。這未包含 PostgreSQL 或 RabbitMQ。
5. 要完全停止所有 theRMT 伺服器上執行的程序可能需要一些時間，因此在「工作管理員」中，請等到沒有任何名稱中包含 Resource Monitoring Tool 的程序仍在執行後，再執行下一個步驟。
6. 在 RMT 伺服器上執行安裝程式。這個動作會安裝或升級任何所需必要條件，然後升級 RMT 伺服器。
    
    **附註：**如果您使用非預設位置，請按一下 EULA 頁面上的 **Customize** 提供自訂安裝位置。Tableau 建議使用 _\\Tableau\\Tableau Resource Monitoring Tool_ 作為安裝 RMT 伺服器的位置。非預設位置範例：**D:\\Tableau\\Tableau Resource Monitoring Tool**。
7. 確認代理程式和 RMT 伺服器都在執行中。如果代理程式和 RMT 伺服器在升級完成後並未自動重新啟動，請自行啟動代理程式和主要服務。

## 代理訊息佇列憑證變換失敗

從版本 2021.3 開始，作為安全性最佳作法，代理程式和 Rabbit MQ 之間的連線憑證必須是該代理程式的唯一憑證。唯一憑證是在新安裝期間建立或在升級到 2021.3 時更新的。

在升級過程中，如果出現網路問題，憑證更新過程可能會失敗，從而導致出現嚴重事件報告。但是，這不會中斷升級過程，升級過程將繼續。升級完成後， Resource Monitoring Tool 將每天重試以建立唯一憑證。為初始失敗和隨後每次失敗的重試建立嚴重事件報告。在此期間，代理程式將繼續使用以前的憑證工作，直到建立新憑證。

問題可能會自行解決，但如果問題仍然存在，請執行以下動作：

- 驗證代理程式是否可以連線到 RMT 伺服器。
- 檢查代理程式和 RMT 伺服器之間的防火牆問題。

## 代理程式停機

當 Tableau Resource Monitoring Tool 無法與 Tableau Server 上的代理程式通訊時，系統會將代理程式停機事件記錄為警告。

請使用下列步驟來疑難排解這個問題：

1. 確保託管代理的硬體正在執行並且可用於與 RMT 伺服器通訊。
2. 確保代理程式服務已成功註冊並正在執行。您可以巡覽到**「管理」**\->**「環境」**\->**「編輯環境」**\->**「伺服器」**索引標籤來查看 Tableau 伺服器節點的完整清單和代理的狀態。

### 代理程式輪詢和事件建立時間

- 代理程式每 5 分鐘向 Resource Monitoring Tool 伺服器傳送一次活動訊號訊息。
- Resource Monitoring Tool 伺服器檢查來自代理程式的最新_活動訊號訊息_是否小於 15 分鐘。
    
    - 如果從代理程式收到的最新_活動訊號訊息_時間小於 15 分鐘，則視為代理程式在線並且不會建立任何事件，並且會清除任何現有的**代理程式關閉**。
    - 如果從代理程式收到的最新_活動訊號訊息_時間超過 15 分鐘，則視為是第一次嘗試失敗。此後的每一分鐘，都會進行一次檢查，再進行兩次。如果在三次嘗試（第一次嘗試和兩次重試）後仍然沒有最近的活動訊號訊息，則建立**代理程式關閉**事件。
    
    **附註：**根據上述輪詢間隔，代理程式離線後大約需要17（15+1+1）分鐘才能建立**代理程式關閉**事件。

## 誰可以執行此動作

Resource Monitoring Tool 管理員或具備**伺服器/環境管理**角色的 Resource Monitoring Tool 使用者。