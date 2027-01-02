---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5f123bbe3f02012f8027b55ef80e5c47123a8da5092a6bc192b9ab0c67d3ad73
title: 效能監視工具
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server/perf_resources.md
canonical_url: https://help.tableau.com/current/server/zh-tw/perf_resources.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9fa9579403a0ac3c432deef3e16cd5acd9a0ab0038db421ddd5a4e7f3d9d4fb8
description: Overview of external tools for monitoring and tuning Tableau Server performance.
---
[跳至主要內容](#main-content)

# 效能監視工具

本主題介紹您可用於監控和調整效能的外部資源。

Tableau Server 包括幾個可用於監視伺服器效能和健康情況的工具。有關這些工具的詳情，請參閱[效能監視概觀](https://help.tableau.com/current/server/zh-tw/perf_monitor.htm)。

**免責聲明**：本主題包括有關協力廠商和社群支援的產品的資訊。請注意，儘管我們盡最大努力使對協力廠商和社群內容的引用保持準確，但我們在此處提供的資訊可能會發生變化，恕不另行通知。有關最新資訊，請查閱此處引用的產品的文件。要瞭解有關社群支援的工具的詳情，請參閱 [IT 和開發人員工具的支援層級](https://www.tableau.com/zh-tw/support-levels-it-and-developer-tools)。

- [TabJolt](https://github.com/tableau/tabjolt)。您可以使用負載和效能測試工具瞭解 Tableau Server 如何擴展工作負載、環境以及告知您的延展性和容量需求。以下是您使用 TabJolt 時的一些重要使用案例：
    
    - 在將測試部署推送到生產環境之前建立伺服器效能和測試部署基準。
    - 在新的 Tableau Server 中，協助瞭解新伺服器如何在您的環境中擴展，特別是您的硬體和工作負載？
    - 升級前瞭解新版本將在環境中擴展。
    - 根據硬體、工作簿及環境，尋找最佳伺服器部署設定。
- [Replayer](https://community.tableau.com/s/question/0D54T00000CWd7cSAD/replayer)。一種可以從 Tableau Server 中針對任何其他伺服器或設定重播基於記錄的真實使用者流量的工具。它將重插 Tableau Server 單使用者或多使用者會話。以下是可以使用重播的一些方法：
    
    - 重播特定的 Tableau Server 會話，並根據開始時間或 RequestID 篩選會話。
    - 使用它來模擬負載情況，以便測試如何擴展和平衡 Tableau Server 安裝。
    - 透過執行和比較 Tableau Server 升級的端到端使用者方案來執行回歸測試。
    - 捕獲和報告單使用者會話中發生的 HTTP 異常。
    - 重播缺陷，以便您可以排除故障並確認是否已修復故障。
- [Scout](https://community.tableau.com/s/question/0D54T00000G54CP/getting-started-scout)。在 Tableau Desktop 和 Tableau Server 中的任何工作簿中捕獲效能指標的實驗性工具。以下是 Scout 可以使用的某些方法：
    
    - 在 Server 上尋找緩慢的工作簿。
    - 在進行伺服器設定或拓撲變更後驗證效能改進或回歸。
    - 驗證升級到新 Tableau Server 後工作簿和儀表板是否正確載入。
    - 驗證資料來源變更後工作簿是否仍然正常工作。
- [TabMon](https://github.com/tableau/TabMon)。一種監視工具，該工具使用 Windows 效能監視器和 Java 管理擴展程式記錄將有關 Tableau Server 的效能資料記錄到 PostGreSQL 資料庫。
- [Microsoft System Center](https://www.microsoft.com/zh-tw/cloud-platform/system-center-2012-r2)。一組用於監視、設定和自動化等操作的伺服器管理產品。
- [Sitescope](https://software.microfocus.com/zh-tw/products/sitescope-application-monitoring/overview)。一種無代理應用程式監視工具。
- [Zabbix](http://www.zabbix.com/)。一種開放原始程式碼的即時監視工具。
- [Splunk](http://www.splunk.com/)。一種用於監視和分析電腦資料（包括記錄）的工具。
- [Graylog](https://www.graylog.org/)。一種開放原始程式碼的記錄管理工具。