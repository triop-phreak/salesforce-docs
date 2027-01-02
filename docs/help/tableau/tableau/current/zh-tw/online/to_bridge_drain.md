---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 572e8df3df958456fbea4937cf7a44e6ea6df8670290984de0f277215ad0c2d9
title: 在關機前清空 Linux Bridge 用戶端
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/online/to_bridge_drain.md
canonical_url: https://help.tableau.com/current/online/zh-tw/to_bridge_drain.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 56be4d4ad4486ae62ccbc3620e1cdb10eca6d53b188883e4faa43e67a135a78b
description: Understand the security design of Tableau Bridge.
products:
  - Tableau Cloud
---
[跳至主要內容](#main-content)

# 在關機前清空 Linux Bridge 用戶端

在容器或叢集中的 Linux 上執行 Tableau Bridge 時，請在停止用戶端前使用排空功能完成正在執行的擷取重新整理。

排空是可選操作。在 Bridge 用戶端設定中開啟。啟用排空時，正常停止容器會通知用戶端完成目前的已發佈資料來源擷取工作，然後關閉，最長可至您設定的時間上限。強制停止（例如 `docker kill` 或 `SIGKILL`）不會排空。這會立即停止處理序。

啟用排空且您發出正常停止命令後，用戶端會進入排空狀態，並立即停止接受、排入佇列或排程任何新的擷取重新整理工作。用戶端會繼續處理所有目前正在進行或已在佇列中的已發佈資料來源擷取重新整理。如果所有正在執行和已排入佇列的重新整理在逾時前完成，則 Bridge 處理序會立即結束。如果先達到逾時，Bridge 會停止等待並結束。不會完成仍在執行的重新整理，Tableau Cloud 會將其顯示為失敗，以便您可以重新執行。要避免關機時重新整理未完成，請將逾時設定為長於您一般最長的重新整理時間。

有關管理 Bridge 用戶端和集區的一般資訊，請參閱[管理集區](https://help.tableau.com/current/online/zh-tw/to_bridge_manage.htm)。有關用戶端問題，請參閱[疑難排解 Tableau Bridge 用戶端問題](https://help.tableau.com/current/online/zh-tw/to_bridge_troubleshoot.htm)。

## 必要條件

排空 Bridge Linux 用戶端需要：

- 在電腦或容器映像上執行 Bridge Linux 用戶端。
- 擁有用戶端設定 JSON 檔案（`TabBridgeClientConfiguration.txt`，位於用戶端的 Configuration 資料夾中）的寫入存取權。
- 透過您的容器執行階段或協調程式停止容器或 Pod（例如， `docker stop`、`podman stop`，或 Kubernetes Pod 刪除或縮減）。
- 將容器停止逾時（寬限期）設定為超過您所設定的排空逾時。建議比清空逾時多出幾分鐘，以防止重新整理中斷。如果寬限期短於 `drainingTimeOutInSeconds`，執行階段會在排空完成之前強制停止容器，並取消任何正在執行的重新整理。

## 排空用戶端

### 步驟 1：開啟清空並設定逾時

1. 開啟適用於您的部署的 Bridge Linux 用戶端設定檔 (`TabBridgeClientConfiguration.txt`)。
2. 新增或編輯 `drainingSettings` 物件。
    
    - 將 `enableDraining` 設定為 `true`。
    - 將 `drainingTimeOutInSeconds` 設定為用戶端在結束前可用於排空的最長時間（以秒為單位）。允許的值為 60 到 14400（1 分鐘到 4 小時）。低於 60 秒的值會自動調整為 60 秒。高於 14400 秒（4 小時）的值會自動調整為 14400 秒。進行此調整時，會記錄警告。
3. 儲存檔案。
4. 重啟或重新部署 Bridge 用戶端。

範例

`{   "drainingSettings": {   "enableDraining": true,   "drainingTimeOutInSeconds": 1800   }   }`

未設定功能時的預設值：

<table class="table--plain"><colgroup><col style="width: 391px;"><col></colgroup><tbody><tr><th style="font-weight: bold;">設定</th><th style="font-weight: bold;">預設值</th></tr><tr><td><code>enableDraining</code></td><td>false（排空關閉）</td></tr><tr><td><code>drainingTimeOutInSeconds</code></td><td>1,800（30 分鐘）</td></tr></tbody></table>

### 步驟 2：停止用戶端以開始排空

Bridge 處理序收到 `SIGTERM` 或 `SIGINT` 訊號時，即會開始清空。`docker stop`、`podman stop` 等命令以及 Kubernetes Pod 刪除都會為您傳送 `SIGTERM`。如果直接在主機上而非在容器中執行 Bridge，請直接將 `SIGTERM` 傳送至 Bridge 處理序以觸發排空。

**附註：**強制終止（比如 `docker kill`、`kill -9` 或將寬限期設定為 `0`）會傳送 `SIGKILL` 訊號。`SIGKILL` 無法由應用程式處理，這會略過清空程序，並立即取消正在執行的擷取重新整理。

預設的協調器寬限期很短，因此必須明確說明將其延長，使其超過您的 `drainingTimeOutInSeconds`。建議增加幾分鐘，以便在最後一個作業完成後能正常結束：

- **Docker** 或 **Podman**：傳遞 `--time <seconds>` 旗標（預設為 10 秒）。
- **Kubernetes**：在 Pod 規格中設定 `terminationGracePeriodSeconds`（預設值為 30 秒）。

### 步驟 3：驗證清空執行

請使用下列任一方法驗證排空是否成功：

- **用戶端記錄檔**：檢查 `TabBridgeClientConfiguration.txt` 記錄檔輸出中是否有以下項目：
    
    - `enableDraining=true; beginning graceful drain`：確認已開始排空。若看到的是 `enableDraining=false`，則表示未套用設定，且 Bridge 立即停止而未排空。
    - `BridgeDrainMetrics: outcome=natural`：表示每個作業都在逾時前完成，且處理序正常結束。
    - `BridgeDrainMetrics: outcome=wait_elapsed`：表示在所有作業完成之前已達到逾時。當時仍在執行的任何重新整理都未完成。
    
    此外，如果設定的 `drainingTimeOutInSeconds` 超出允許範圍，請檢查是否有任何關於自動逾時調整的記錄警告。
- **Bridge 狀態**：檢閱 Tableau Cloud 中的「作業」頁面或 Bridge 擷取，以確認正在進行的作業是否在用戶端關閉之前完成。結束前未完成的作業會顯示為失敗，可以手動重新執行。

有關排空疑難排解，請參閱[排空問題疑難排解。](https://help.tableau.com/current/online/zh-tw/to_bridge_troubleshoot.htm#Troubleshooting_Draining_Issues)