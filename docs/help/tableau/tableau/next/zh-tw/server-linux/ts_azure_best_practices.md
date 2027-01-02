---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7760675e55ad51242a8ff4aa89d3715d5176cb9aae46be9320f3011a6c49e4ca
title: 在 Microsoft Azure 上安裝 Tableau Server 的最佳做法
collection: tableau
version: next
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/next/zh-tw/server-linux/ts_azure_best_practices.md
canonical_url: https://help.tableau.com/v0.0/server-linux/zh-tw/ts_azure_best_practices.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c2b754af84995086af1fed8b2fc9872b1f97591ce03c8eba7135a91c57b0a8c3
description: 我們會繼續支援共用雲端部署，但不再更新協力廠商共用雲端部署的內容。
---
[跳至主要內容](#main-content)

# 在 Microsoft Azure 上安裝 Tableau Server 的最佳做法

## 這是封存內容

我們會繼續支援共用雲端部署，但不再更新協力廠商共用雲端部署的內容。

有關最新的 Tableau Server 部署內容，請參閱 Tableau Server 說明中的[部署](https://help.tableau.com/current/server-linux/zh-tw/install.htm) 部分。

對於有存取權的客戶，我們建議使用 Tableau Cloud。有關更多詳細資訊，請參閱：

- [Tableau Cloud 手動移轉指南](https://help.tableau.com/current/guides/migration/zh-tw/emg_intro.htm)
- [Tableau Cloud 管理員試用版](https://help.tableau.com/current/server-linux/zh-tw/install.htm)
- [Tableau Cloud：管理員入門](https://www.tableau.com/zh-tw/learn/get-started/online-admin)

## 簡介

以下最佳做法能夠改善在雲端安裝 Tableau Server 的體驗。

- 閱讀 Tableau Server 的[規劃您的部署](https://help.tableau.com/v0.0/server-linux/zh-tw/plan.htm)章節。
- 閱讀[開始之前需要的內容](https://help.tableau.com/v0.0/server-linux/zh-tw/ts_azure_prerequisites.htm)。
- 閱讀 Tableau Server [安全強化檢查清單](https://help.tableau.com/v0.0/server-linux/zh-tw/security_harden.htm)。
- 如果您不熟悉該雲端環境，請使用 [AWS Free Tier](https://azure.microsoft.com/zh-tw/free/) 熟悉該雲端環境中的操作，然後再在 Microsoft Azure 上部署 Tableau Server。
- 閱讀並瞭解 Microsoft Azure 上的[網路拓撲](https://docs.microsoft.com/zh-tw/azure/architecture/reference-architectures/hybrid-networking/)，以及如何構建該拓撲。

## 降低成本

Microsoft Azure 以即付即用方式提供雲端服務。成本由您執行的服務以及您使用服務的時長確定。不同執行個體類型和規模組合的成本不同。有關服務定價的詳情，請參閱 [Azure 定價](https://azure.microsoft.com/zh-tw/pricing/calculator/)。可以使用 [Microsoft Azure 定價計算器](https://azure.microsoft.com/zh-tw/pricing/calculator/)來估計您的每月總成本。您也可以使用 [Microsoft Azure 擁有權總成本 (TCO) 計算器](http://tco.microsoft.com/)來比較本機成本和雲端成本。

為了幫助持續監控和控制使用成本，您可以使用針對 Microsoft Azure 設定計費通知，以便在您的每月 Microsoft Azure 成本達到預定義支出閾值時提醒您。有關詳情，請參閱 Microsoft Azure 網站上的[為 Microsoft Azure 訂閱設定計費或信用額度警報](https://docs.microsoft.com/zh-tw/azure/billing/billing-set-up-alerts)。