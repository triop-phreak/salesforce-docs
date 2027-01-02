---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 11e070167bbfa5e2444a858570a046bb13906f0792fd34d6f0a4f800af2af345
title: Tableau 平台架構
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/blueprint/bp_server_architecture.md
canonical_url: https://help.tableau.com/current/blueprint/zh-tw/bp_server_architecture.htm
source_site: help.tableau.com
content_type: documentation
content_hash: cae5f617bfcf9a7caa3085b2cd54b219c05f98adec0e25ceb9fde19c02598d84
description: Blueprint overview of the Tableau platform architecture for Tableau Server and Tableau Cloud.
---
[跳至主要內容](#main-content)

# Tableau 平台架構

> [!TIP]
> 
> 此內容是 Tableau Blueprint 的一部分，這是一個成熟度架構，可讓您放大並改進組織使用資料推動影響的方式。請使用我們的[評估](https://www.tableau.com/zh-tw/learn/webinars/tableaus-blueprint-self-assessment)開啟您的旅程。

## Tableau Server

Tableau Server 為您的使用者提供了完整的現代分析平台。Tableau 的結構具有彈性，讓您幾乎可以在任何地方執行平台。您可以將 Tableau Server 安裝在企業內部、私有雲端或資料中心、Amazon EC2、Google Cloud Platform、MS Azure 或阿里雲上。Tableau Server 也可以在虛擬化平台上執行。

多個伺服器程序會共同運作來提供不同層級的服務。若要瞭解這些程序如何共同運作，請參閱 Tableau Public 上的 [Tableau Server 程序](https://public.tableau.com/profile/technical.product.marketing#!/vizhome/TableauServerProcessScenarios/ServerArchitectureFlow?publish=yes)。由於 Tableau Server 會與 IT 基礎架構中的許多元件整合，因此瞭解 Tableau Server 如何與 IT 基礎架構整合非常重要。如需程序的詳細資訊，請參閱 Tableau Server 程序 ([Windows](https://help.tableau.com/current/server/zh-tw/processes.htm) | [Linux](https://help.tableau.com/current/server-linux/zh-tw/processes.htm))。如要進一步瞭解參考架構中部署的 Tableau Server 程序，以掌握適合企業的最小 Tableau Server 部署，請參閱 Tableau Server 部署指南中的第　2　部分：[第 2 部分 - 瞭解 Tableau Server 部署參考架構](https://help.tableau.com/current/guides/enterprise-deployment/zh-tw/edg_part2.htm)。

## Tableau Cloud

Tableau Cloud 是軟體即服務 (SaaS) 部署，建構目的是為了在多租用戶（共用運算）環境中，為擁有數千名分散在不同地理位置的使用者的數千個站台提供服務。Tableau Cloud 會使用產品中提供的高可用性功能和雲端架構最佳做法提供可靠的體驗。Tableau Cloud 支援混合資料架構，其網路組合包括內部部署、私有雲端和公有雲端。下圖是 Tableau Cloud 的 Tableau 內部部署的進階圖解：

![圖表說明資料請求從用戶端透過各種資料庫和雲端平台到達 Tableau Cloud 伺服器的路徑。](/tableau/current/zh-tw/blueprint/zh-tw/Img/bp_tol_architecture.png)

Tableau 管理許多不同的資料來源，包括 SQL Server、PostgreSQL、MySQL、Redshift、Snowflake、Google Big Query 以及跨越不同網路的平面檔。公有雲端資料連線一般採直接進行。對於私有連線，Tableau Bridge 服務集區可以方便地實現企業內部或VPC資料庫的即時查詢功能，以及排定的擷取重新整理。

如需詳細資訊，請參閱：

- [Tableau Cloud 可擴充性白皮書](https://www.tableau.com/zh-tw/learn/whitepapers/tableau-online-scalability-overview-proof-points)
- [直接連線雲端資料](https://help.tableau.com/current/online/zh-tw/to_connect_live_sql.htm)
- [開始使用 Tableau Bridge](https://help.tableau.com/current/online/zh-tw/qs_refresh_local_data.htm)
- [規劃您的 Bridge 部署](https://help.tableau.com/current/online/zh-tw/to_bridge_scale.htm)