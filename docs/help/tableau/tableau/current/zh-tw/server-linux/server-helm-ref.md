---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: aad9fc05c825be18de3a1edbdf25346ba5714c70529d77afac6b2d8397123a06
title: Helm Chart 參考
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server-linux/server-helm-ref.md
canonical_url: https://help.tableau.com/current/server-linux/zh-tw/server-helm-ref.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 964c0c38745cb0117541fa6bfb56a0a208211edf84beb7df56ec5234c715fc6a
description: 重要提示：本文件假設您瞭解 Helm 和 Helm Chart，並且不嘗試提供詳細的規範性範例。它是為熟悉 Tableau Server 以及 Helm 和 Helm Chart的客戶設計的。
---
[跳至主要內容](#main-content)

# Tableau Server Helm Chart - 參考

**重要提示**：本文件假設您瞭解 Helm 和 Helm Chart，並且不嘗試提供詳細的規範性範例。它是為熟悉 Tableau Server 以及 Helm 和 Helm Chart的客戶設計的。

## 簡介

本主題提供使用 Helm Chart 在 Kubernetes 上部署 Tableau Server 的參考資訊。

### 值屬性矩陣

下表列出了 `values.yaml` 中的所有分葉屬性。

- **值**：點分隔鍵路徑
- **可選**：Chart 轉譯時是否可以省略此屬性
- **預期值**：有效的類型或允許的值
- 範圍：數值或語意範圍（如適用）

| 值 | 預設值 | 描述 | 可選 | 預期值 | 範圍 |
| --- | --- | --- | --- | --- | --- |
| deploymentMode | single | 部署模式選取器 | true | `single` 或 `multinode` | 不適用 |
| image.repository | "" | Tableau 映像存放庫 | false | 容器映像存放庫字串 | 非空白字串 |
| image.tag | "" | Tableau 映像標記 | false | 映像標記字串 | 非空白字串 |
| image.pullPolicy | IfNotPresent | 映像提取原則 | true | `Always,IfNotPresent,Never` | 不適用 |
| image.pullSecrets | \[\] | 映像提取密碼參考 | true | 密碼名稱的字串陣列 | 不適用 |
| serviceAccount.create | true | 建立專用 ServiceAccount | true | 布林值 | 不適用 |
| serviceAccount.name | "" | ServiceAccount 名稱覆寫 | true | 字串 | DNS 標籤 |
| serviceAccount.annotations | {} | ServiceAccount 註釋 | true | 地圖\[字串\]字串 | 不適用 |
| securityContext.runAsUser | 999 | 容器 UID | true | 整數 | \>=0 |
| securityContext.runAsGroup | 998 | 容器 GID | true | 整數 | \>=0 |
| podSecurityContext.runAsUser | 999 | Pod 層級 UID | true | 整數 | \>=0 |
| podSecurityContext.runAsGroup | 998 | Pod 層級 GID | true | 整數 | \>=0 |
| podSecurityContext.fsGroup | 998 | 共用磁碟區 FS 群組 | true | 整數 | \>=0 |
| podSecurityContext.fsGroupChangePolicy | OnRootMismatch | FS 群組擁有權原則 | true | `OnRootMismatch` 或 `Always` | 不適用 |
| primary.replicaCount | 1 | 主要 StatefulSet 複本 | true | 整數 | \>=1 |
| primary.hostname | primary | 主要主機名稱提示 | true | 字串 | 非空白 |
| primary.resources.limits.cpu | "16" | 主要 CPU 限制 | true | Kubernetes CPU 數量 | \>0 |
| primary.resources.limits.memory | "64Gi" | 主要記憶體限制 | true | Kubernetes 記憶體數量 | \>0 |
| primary.resources.requests.cpu | "8" | 主要 CPU 請求 | true | Kubernetes CPU 數量 | \>0 |
| primary.resources.requests.memory | "32Gi" | 主要記憶體請求 | true | Kubernetes 記憶體數量 | \>0 |
| primary.nodeSelector | {} | 主要節點選取器 | true | 地圖\[字串\]字串 | 不適用 |
| primary.tolerations | \[\] | 主要容忍度 | true | 容忍度物件陣列 | 不適用 |
| primary.affinity | {} | 主要親和性規則 | true | 親和性物件 | 不適用 |
| worker.replicaCount | 1 | 背景工作 StatefulSet 複本 | true | 整數 | \>=0 |
| worker.hostname | worker | 背景工作主機名稱提示 | true | 字串 | 非空白 |
| worker.resources.limits.cpu | "16" | 背景工作 CPU 限制 | true | Kubernetes CPU 數量 | \>0 |
| worker.resources.limits.memory | "64Gi" | 背景工作記憶體限制 | true | Kubernetes 記憶體數量 | \>0 |
| worker.resources.requests.cpu | "8" | 背景工作 CPU 請求 | true | Kubernetes CPU 數量 | \>0 |
| worker.resources.requests.memory | "32Gi" | 背景工作記憶體請求 | true | Kubernetes 記憶體數量 | \>0 |
| worker.nodeSelector | {} | 背景工作節點選取器 | true | 地圖\[字串\]字串 | 不適用 |
| worker.tolerations | \[\] | 背景工作容忍度 | true | 容忍度物件陣列 | 不適用 |
| worker.affinity | {} | 背景工作親和性規則 | true | 親和性物件 | 不適用 |
| worker.healthChecks.enabled | false | 啟用背景工作探查 | true | 布林值 | 不適用 |
| env.ACCEPTEULA | "1" | 接受 Tableau EULA | true | "`1`" 或 "`0`" | 不適用 |
| env.LICENSE\_KEY | "" | 產品金鑰（透過環境變數） | true | 字串 | 若使用，則非空白 |
| env.TABLEAU\_HOSTNAME | "" | 明確 Tableau 主機名稱 | true | 字串 | DNS 名稱/FQDN |
| env.TSM\_ONLY | "0" | 執行僅 TSM 模式 | true | "`1`" 或 "`0`" | 不適用 |
| env.TSM\_REMOTE\_UID | "" | TSM 遠端 UID | true | 數字字串 | \>=0 |
| env.TSM\_REMOTE\_USERNAME | "" | TSM 遠端使用者名稱 | true | 字串 | 不適用 |
| env.TSM\_REMOTE\_PASSWORD | "" | TSM 遠端密碼（透過環境變數） | true | 字串 | 若使用，則非空白 |
| env.TABLEAU\_USERNAME | "" | Tableau 管理員使用者名稱（透過環境變數） | true | 字串 | 若使用，則非空白 |
| env.TABLEAU\_PASSWORD | "" | Tableau 管理員密碼（透過 環境變數） | true | 字串 | 若使用，則非空白 |
| env.ALWAYS\_WRITE\_BOOTSTRAP\_FILE | "0" | 從主要節點寫入啟動程序檔案 | true | "`1`" 或 "`0`" | 不適用 |
| env.BOOTSTRAP\_INSTALL | "0" | 背景工作啟動程序安裝模式 | true | "`1`" 或 "`0`" | 不適用 |
| env.WAIT\_FOR\_BOOTSTRAP\_FILE | "0" | 背景工作啟動程序安裝模式 | true | "`1`" 或 "`0`" | 不適用 |
| env.HTTP\_PROXY | "" | 等待啟動程序檔案 | true | URL 字串 | 不適用 |
| env.HTTPS\_PROXY | "" | HTTPS proxy URL | true | URL 字串 | 不適用 |
| env.NO\_PROXY | "" | HTTPS proxy URL | true | 以逗號分隔的主機/CIDR | 不適用 |
| env.PORT\_RANGE\_MIN | 8600 | 動態連接埠範圍最小值 無 proxy 清單 | true | 數字字串 | 1-65535 |
| env.PORT\_RANGE\_MAX | 9000 | 動態連接埠範圍最大值 | true | 數字字串 | 1-65535; >= min |
| env.COORDINATION\_SERVICE\_CLIENT\_PORT | "" | ZK 用戶端連接埠覆寫 | true | 數字字串 | 1-65535 |
| env.COORDINATION\_SERVICE\_PEER\_PORT | "" | ZK 對等連接埠覆寫 | true | 數字字串 | 1-65535 |
| env.LICENSE\_SERVICE\_VENDOR\_DAEMON\_PORT | "" | ZK 領導者連接埠覆寫 | true | 數字字串 | 1-65535 |
| env.COORDINATION\_SERVICE\_LEADER\_PORT | "" | 授權守護程式連接埠覆寫 | true | 數字字串 | 1-65535 |
| env.AGENT\_FILE\_TRANSFER\_PORT | "" | 代理程式檔案傳輸連接埠覆寫 | true | 數字字串 | 1-65535 |
| env.CONTROLLER\_PORT | "" | 控制器連接埠覆寫 | true | 數字字串 | 1-65535 |
| persistence.enabled | true | 啟用資料 PVC | true | 布林值 | 不適用 |
| persistence.storageClass | "" | 資料 PVC 儲存類別 | true | 字串 | 現有儲存類別 |
| persistence.accessMode | ReadWriteOnce | 資料 PVC 存取模式 | true | `ReadWriteOnce,ReadOnlyMany,ReadWriteMany` | 不適用 |
| persistence.size | 100Gi | 資料 PVC 大小 | true | Kubernetes 數量 | \>0 |
| persistence.bootstrap.enabled | true | 啟用啟動程序 PVC（多節點） | true | 布林值 | 不適用 |
| persistence.bootstrap.storageClass | "" | 啟動程序 PVC 儲存類別 | true | 字串 | 現有儲存類別 |
| persistence.bootstrap.accessMode | ReadWriteMany | 啟動程序 PVC 存取模式 | true | 通常為 `ReadWriteMany` | 不適用 |
| persistence.bootstrap.size | 1Gi | 啟動程序 PVC 大小 | true | Kubernetes 數量 | \>0 |
| persistence.bootstrap.createPV | false | 讓 Chart 建立靜態 PV | true | 布林值 | 不適用 |
| persistence.bootstrap.volumeName | "" | 明確啟動程序 PV 名稱繫結 | true | 字串 | 現有 PV 名稱 |
| persistence.bootstrap.pv.name | "" | `createPV=true` 時的 PV 名稱 | true | 字串 | DNS-1123 |
| persistence.bootstrap.pv.capacity | 1Gi | PV 容量 | true | Kubernetes 數量 | \>0 |
| persistence.bootstrap.pv.reclaimPolicy | Retain | PV 回收原則 | true | `Retain,Delete,Recycle` | 不適用 |
| persistence.bootstrap.pv.volumeMode | Filesystem | PV 磁碟區模式 | true | `Filesystem` 或 `Block` | 不適用 |
| persistence.bootstrap.pv.csi.driver | efs.csi.aws.com | 啟動程序 PV 的 CSI 驅動程式 | true | CSI 驅動程式名稱 | 不適用 |
| persistence.bootstrap.pv.csi.volumeHandle | "" | EFS/檔案系統控制代碼 | true | 提供者特定的 ID | 若 `createPV=true`，非空白 |
| persistence.bootstrap.pv.csi.volumeAttributes | {} | CSI 磁碟區屬性對應 | true | 地圖\[字串\]字串 | 不適用 |
| persistence.bootstrap.permissionsFix.enabled | false | 啟用啟動程序權限初始化 | true | 布林值 | 不適用 |
| persistence.bootstrap.permissionsFix.image | busybox:1.36 | 權限修正映像 | true | 有效的映像參考 | 不適用 |
| persistence.bootstrap.permissionsFix.runAsUser | 0 | 權限修正初始化的 UID | true | 整數 | \>=0 |
| persistence.bootstrap.permissionsFix.fsOwner | 999 | 啟動程序目錄的 chown UID | true | 整數 | \>=0 |
| persistence.bootstrap.permissionsFix.fsGroup | 998 | 啟動程序目錄的變更擁有者 GID | true | 整數 | \>=0 |
| persistence.bootstrap.permissionsFix.dirMode | "2775" | 啟動程序目錄的 chmod 模式 | true | 字串八進位模式 | 0000-7777 |
| config.configJson | JSON 區塊 | Tableau `config.json` 內容 | true | 有效的 JSON 字串 | 不適用 |
| config.regInfoJson | JSON 區塊 | Tableau 註冊 JSON | true | 有效的 JSON 字串 | 不適用 |
| config.tabsvcYml | YAML 區塊 | Tableau `tabsvc.yml` 內容 | true | 有效的 YAML 字串 | 不適用 |
|   |   | 產品金鑰（透過 Chart 密碼） | true | 字串 | 若使用，則非空白 |
| secrets.tsmRemotePassword | "" | TSM 遠端密碼（透過密碼） | true | 字串 | 若使用，則非空白 |
| secrets.tableauUsername | "" | Tableau 管理員使用者名稱（透過密碼） | true | 字串 | 若使用，則非空白 |
| secrets.tableauPassword | "" | Tableau 管理員密碼（透過密碼） | true | 字串 | 若使用，則非空白 |
| service.primary.type | ClusterIP | 主要服務類型 | true | `ClusterIP,NodePort,LoadBalancer` | 不適用 |
| service.primary.ports.http | 80 | 主要 HTTP 連接埠 | true | 整數 | 1-65535 |
| service.primary.ports.gateway | 8080 | 主要閘道連接埠 | true | 整數 | 1-65535 |
| service.primary.ports.ssl | 8443 | 主要 SSL 連接埠 | true | 整數 | 1-65535 |
| service.primary.ports.tsm | 8850 | 主要 TSM 連接埠 | true | 整數 | 1-65535 |
| service.primary.ports.dynamic.start | 8600 | 動態連接埠起始值 | true | 整數 | 1-65535 |
| service.primary.ports.dynamic.end | 9000 | 動態連接埠結束值 | true | 整數 | 1-65535; >= 起始值 |
| service.primary.annotations | {} | 主要服務註釋 | true | 地圖\[字串\]字串 | 不適用 |
| service.worker.ports.http | ClusterIP | 背景工作服務類型 | true | `ClusterIP,NodePort,LoadBalancer` | 不適用 |
| service.worker.ports.http | 80 | 背景工作 HTTP 連接埠 | true | 整數 | 1-65535 |
| service.worker.ports.gateway | 8080 | 背景工作閘道連接埠 | true | 整數 | 1-65535 |
| service.worker.ports.ssl | 8443 | 背景工作 SSL 連接埠 | true | 整數 | 1-65535 |
| service.worker.ports.tsm | 8850 | 背景工作 TSM 連接埠 | true | 整數 | 1-65535 |
| service.worker.ports.dynamic.start | 8600 | 背景工作動態起始值 | true | 整數 | 1-65535 |
| service.worker.ports.dynamic.end | 9000 | 背景工作動態結束值 | true | 整數 | 1-65535; >= 起始值 |
| service.worker.annotations | {} | 背景工作服務註釋 | true | 地圖\[字串\]字串 | 不適用 |
| ingress.enabled | false | 啟用輸入 | true | 布林值 | 不適用 |
| ingress.className | "" | 輸入類別名稱 | true | 字串 | 現有類別 |
| ingress.annotations | {} | 輸入註釋 | true | 地圖\[字串\]字串 | 不適用 |
| ingress.hosts | \[{host: tableau.example.com, paths:\[...\]}\] | 輸入主機/路徑設定 | true | 主機/路徑物件陣列 | 不適用 |
| ingress.tls | \[\] | 輸入 TLS 項目 | true | TLS 物件陣列 | 不適用 |
| healthChecks.startup.enabled | true | 啟用啟動探查 | true | 布林值 | 不適用 |
| healthChecks.startup.initialDelaySeconds | 300 | 啟動探查延遲 | true | 整數 | \>=0 |
| healthChecks.startup.periodSeconds | 15 | 啟動探查週期 | true | 整數 | \>=1 |
| healthChecks.startup.timeoutSeconds | 30 | 啟動探查逾時 | true | 整數 | \>=1 |
| healthChecks.startup.failureThreshold | 200 | 啟動失敗閾值 | true | 整數 | \>=1 |
| healthChecks.liveness.enabled | true | 啟用活躍度探查 | true | 布林值 | 不適用 |
| healthChecks.liveness.initialDelaySeconds | 300 | 活躍度探查延遲 | true | 整數 | \>=0 |
| healthChecks.liveness.periodSeconds | 30 | 活躍度探查週期 | true | 整數 | \>=1 |
| healthChecks.liveness.timeoutSeconds | 10 | 活躍度探查逾時 | true | 整數 | \>=1 |
| healthChecks.liveness.successThreshold | 1 | 活躍度成功閾值 | true | 整數 | \>=1 |
| healthChecks.liveness.failureThreshold | 3 | 活躍度失敗閾值 | true | 整數 | \>=1 |
| healthChecks.readiness.enabled | true | 啟用整備度探查 | true | 布林值 | 不適用 |
| healthChecks.readiness.initialDelaySeconds | 300 | 整備度探查延遲 | true | 整數 | \>=0 |
| healthChecks.readiness.periodSeconds | 10 | 整備度探查週期 | true | 整數 | \>=1 |
| healthChecks.readiness.timeoutSeconds | 5 | 整備度探查逾時 | true | 整數 | \>=1 |
| healthChecks.readiness.successThreshold | 1 | 整備度成功閾值 | true | 整數 | \>=1 |
| healthChecks.readiness.failureThreshold | 3 | 整備度失敗閾值 | true | 整數 | \>=1 |
| podDisruptionBudget.enabled | false | 啟用 PodDisruptionBudget | true | 布林值 | 不適用 |
| podDisruptionBudget.minAvailable | 1 | 可用的最小 Pod | true | 整數或百分比字串 | \>=0 |
| labels | {} | 額外通用標籤 | true | 地圖\[字串\]字串 | 不適用 |
| annotations | {} | 額外通用註釋 | true | 地圖\[字串\]字串 | 不適用 |
| podLabels | {} | 額外 Pod 標籤 | true | 地圖\[字串\]字串 | 不適用 |
| podAnnotations | {} | 額外 Pod 註釋 | true | 地圖\[字串\]字串 | 不適用 |
| hooks.autoApplyWorkerTopology.enabled | false | 啟用安裝/升級後拓撲勾點 | true | 布林值 | 不適用 |
| hooks.autoApplyWorkerTopology.kubectlImage | bitnami/kubectl:latest | 勾點作業 kubectl 映像 | true | 有效的映像參考 | 不適用 |
| hooks.autoApplyWorkerTopology.timeoutSeconds | 3600 | 等待背景工作時勾點逾時 | true 整數 >=60 | 整數 >=60 | \>=60 |

## 其他資源

- [Tableau Server Helm Chart - 概觀](https://help.tableau.com/current/server-linux/zh-tw/server-in-container_helm-chart.htm)
- [Tableau Server Helm Chart - 必要條件](https://help.tableau.com/current/server-linux/zh-tw/server-helm-prerequisites.htm)
- [Tableau Server Helm Chart - 部署](https://help.tableau.com/current/server-linux/zh-tw/server-helm-deploy.htm)
- [Tableau Server Helm Chart - 範例](https://help.tableau.com/current/server-linux/zh-tw/server-helm-examples.htm)
- [Tableau Server Helm Chart - 疑難排解](https://help.tableau.com/current/server-linux/zh-tw/server-helm-troubleshooting.htm)
- [Tableau Server 文件](https://help.tableau.com/current/server-linux/zh-tw/)