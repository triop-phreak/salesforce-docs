---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7e573d8064e699f2cd88aa3e8f377240d1a77c8224619e61e7e7536da84e7670
title: Tableau Server 微服務容器
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server-linux/server_process_container.md
canonical_url: https://help.tableau.com/current/server-linux/zh-tw/server_process_container.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 54995ff568c4f62954d9d660ae61d15ef4faf529cb1b6c526e80b4e9430baa44
description: Understand and manage Tableau Server microservice containers.
---
[跳至主要內容](#main-content)

# Tableau Server 微服務容器

預設情況下，互動式微服務容器的某個執行個體會新增到已安裝應用程式伺服器 (Vizportal) 的每個節點上，非互動式微服務容器的某個執行個體會新增到已安裝背景程式的每個節點上。雖然您無法直接新增微服務容器，但可以根據需要使用 TSM CLI 變更兩個微服務容器的執行個體數量。如果從節點移除背景程式或應用程式伺服器的所有執行個體，也會移除容器程序。

微服務容器和微服務：

- 互動式微服務容器：
    
    - MessageBus 微服務
    - 關聯性查詢微服務
    - 認證服務
    - 建議：微服務（版本 2023.3.3 新增）
- 非互動式微服務容器：
    
    - 關聯性內嵌器微服務
    - 外部內容提供者微服務
    - 流程提供者微服務
    - 內容提供者微服務

## 檢視微服務容器狀態

您可以從 TSM 狀態頁面或從命令列使用 `tsm status -v` 命令，查看微服務容器處理序的狀態。當您使用 TSM 狀態頁面[檢視伺服器處理序狀態](https://help.tableau.com/current/server-linux/zh-tw/service_viewstatus.htm)時，每個容器處理序的狀態都可見，但您看不到容器中任意微服務的狀態。當您使用命令列時，則會顯示更多詳細資料，包括每個微服務的狀態。

### 微服務容器狀態

容器處理序的狀態取決於容器中微服務的狀態。當容器處理序中的所有微服務都按預期執行，則容器狀態為使用中（在 TSM 狀態頁面上）或 `running` （從 TSM 命令列檢視時）。如果容器處理序中的所有微服務都停止，則容器狀態為錯誤（在 TSM 狀態頁面上）或 `stopped` （從 TSM 命令列）。如果一個微服務停止，但至少有一個其他微服務正在執行，則容器狀態為已降級（在 TSM 狀態頁面上）或 `degraded` （從 TSM 命令列）。

當容器處理序中的所有微服務狀態都為正在執行時，則容器狀態為 `Active`。如果容器中的任意微服務為錯誤狀態（狀態為 `stopped` ），則容器處理序狀態為 `degraded`。如果容器中的所有微服務都為錯誤狀態，則容器狀態為 `error`。

若要從 TSM 狀態頁面檢視微服務容器狀態：

1. 在瀏覽器中開啟 TSM：
    
    http://<tsm-computer-name>:8850
2. 按一下**「狀態」**：
    
    頁面顯示互動式微服務容器和非互動式微服務容器處理序的狀態以及其他作為 TSM 或 Tableau Server 一部份執行的處理序狀態。
    
    您無法看到容器處理序中單個微服務的狀態，但如果容器處理序的狀態為使用中（綠色核取符號），則其包含的微服務全部按預期執行。若要查看單個微服務的狀態，請使用 TSM 命令列。
    
    **附註**：容器處理序的狀態不會在更舊的 Tableau Server 狀態頁面上顯示。有關兩種狀態頁面和他們的不同詳情，請參閱[檢視伺服器處理序狀態](https://help.tableau.com/current/server-linux/zh-tw/service_viewstatus.htm)。

若要從 TSM 命令列檢視微服務容器狀態：

1. 在初始節點（安裝了 TSM 的節點）上以管理員身分開啟命令提示字元。
2. 執行以下命令：
    
    `tsm status -v`
    
    此命令的輸出將顯示容器服務的狀態以及其中的微服務：
    
    node1: TABLEAUSVR01
    Status: RUNNING
    'Tableau Server Gateway 0' is running.
    'Tableau Server Application Server 0' is running.
    'Tableau Server Interactive Microservice Container 0' is running.
        'MessageBus Microservice 0' is running.
        'Relationship Query Microservice 0' is running.
    'Tableau Server VizQL Server 0' is running.
    'Tableau Server VizQL Server 1' is running.
    'Tableau Server VizQL Server 2' is running.
    'Tableau Server VizQL Server 3' is running.
    'Tableau Server Cache Server 0' is running.
    'Tableau Server Cache Server 1' is running.
    'Tableau Server Coordination Service 0' is running.
    'Tableau Server Cluster Controller 0' is running.
    'Tableau Server Search And Browse 0' is running.
    'Tableau Server Backgrounder 0' is running.
    'Tableau Server Backgrounder 1' is running.
    'Tableau Server Non-Interactive Microservice Container 0' is running.
         'Relationship Ingestor Microservice 0' is running.
         'External Content Provider Microservice 0' is running.
         'Flow Provider Microservice 0' is running.
         'Content Provider Microservice 0' is running.
    'Tableau Server Data Server 0' is running.
    'Tableau Server Data Server 1' is running.
    'Tableau Server Data Engine 0' is running.
    'Tableau Server File Store 0' is running.
    'Tableau Server Repository 0' is running (Active Repository).
    'Tableau Server Tableau Prep Conductor 0' is running.
    'Tableau Server Elastic Server 0' is running.
    'Tableau Server Ask Data 0' is running.
    'Tableau Server Administration Agent 0' is running.
    'Tableau Server Administration Controller 0' is running.
    'Tableau Server Service Manager 0' is running.
    'Tableau Server License Manager 0' is running.
    'Tableau Server Client File Service 0' is running.
    'Tableau Server Database Maintenance 0' is stopped.
    'Tableau Server Backup/Restore 0' is stopped.
    'Tableau Server Site Import/Export 0' is stopped.
    'Tableau Server SAML Service 0' is stopped.
    c:\\Program Files\\Tableau\\Tableau Server\\packages\\scripts.near.18.1216.1859>