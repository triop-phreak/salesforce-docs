---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e6011159f52ea83aa095e281b6ce9327686221dcc6022fd96d49ab834ea688a5
title: 在 Amazon Web Services 上安裝 Tableau Server 的最佳作法
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server-linux/ts_aws_best_practices.md
canonical_url: https://help.tableau.com/current/server-linux/zh-tw/ts_aws_best_practices.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8c53aafa19645f7929a8ead40d21dee521325a41ecd863d7634e34ac5c265c87
description: 我們會繼續支援共用雲端部署，但不再更新協力廠商共用雲端部署的內容。
---
[跳至主要內容](#main-content)

# 在 Amazon Web Services 上安裝 Tableau Server 的最佳作法

## 這是封存內容

我們會繼續支援共用雲端部署，但不再更新協力廠商共用雲端部署的內容。

有關最新的 Tableau Server 部署內容，請參閱 Tableau Server 說明中的[部署](https://help.tableau.com/current/server-linux/zh-tw/install.htm) 部分。

對於有存取權的客戶，我們建議使用 Tableau Cloud。有關更多詳細資訊，請參閱：

- [Tableau Cloud 手動移轉指南](https://help.tableau.com/current/guides/migration/zh-tw/emg_intro.htm)
- [Tableau Cloud 管理員試用版](https://help.tableau.com/current/server-linux/zh-tw/install.htm)
- [Tableau Cloud：管理員入門](https://www.tableau.com/zh-tw/learn/get-started/online-admin)

## 簡介

以下最佳做法能夠改善在雲端安裝 Tableau Server 的體驗。

- 閱讀 Tableau Server 的[規劃您的部署](https://help.tableau.com/current/server-linux/zh-tw/plan.htm)章節。
- 閱讀[開始之前需要的內容](https://help.tableau.com/current/server-linux/zh-tw/ts_aws_prerequisites.htm)。
- 閱讀 Tableau Server [安全強化檢查清單](https://help.tableau.com/current/server-linux/zh-tw/security_harden.htm)。
- 如果您不熟悉該雲端環境，請使用 [AWS Free Tier](https://aws.amazon.com/free/) 熟悉該雲端環境中的操作，然後再在 AWS 上部署 Tableau Server。
- 閱讀並瞭解 [AWS 上的網路拓撲](http://docs.aws.amazon.com/gettingstarted/latest/awsgsg-intro/gsg-aws-compute-network.html)，以及如何構建該拓撲。
- 使用 [Amazon 彈性網路介面](https://docs.aws.amazon.com/vpc/latest/userguide/VPC_ElasticNetworkInterfaces.html)，為您的 Amazon EC2 執行個體提供靜態的 MAC 位址。

## 降低成本

AWS 以即付即用方式提供雲端服務。成本由您執行的服務以及您使用服務的時長確定。不同執行個體類型和規模組合的成本不同。有關服務定價的詳情，請參閱 AWS 網站上的 [AWS 定價](https://aws.amazon.com/pricing/)。可以在 AWS 網站中使用 [AWS 每月費用簡單計算器](http://calculator.s3.amazonaws.com/index.html)來估計您的每月總成本。您也可以在 AWS 網站中使用 [AWS 擁有權總成本 (TCO) 計算器](https://aws.amazon.com/tco-calculator/)來比較本機成本和雲端成本。

為了幫助持續監控和控制使用成本，您可以使用 Amazon CloudWatch，以便 在您的每月 AWS 成本達到預定義支出閾值時提醒您。有關詳情，請參閱 AWS 網站上《Amazon CloudWatch 使用者指南》中的[使用 Cloudwatch 監控您的估算費用](http://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/gs_monitor_estimated_charges_with_cloudwatch.html)。