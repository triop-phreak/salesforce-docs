---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 298412622692f75ff2cef18a8e30fd17e35a8910c9f477a350eb757844856f5b
title: 在阿里雲上安裝 Tableau Server 的最佳作法
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server-linux/ts_alibaba_best_practices.md
canonical_url: https://help.tableau.com/current/server-linux/zh-tw/ts_alibaba_best_practices.htm
source_site: help.tableau.com
content_type: documentation
content_hash: fdc81d1f3ce6f0d2cd8dc480c963932c37a92521547a389975ece1cf001b6f29
description: This feature is retired.
---
[跳至主要內容](#main-content)

# 在阿里雲上安裝 Tableau Server 的最佳作法

## 這是封存內容

我們會繼續支援共用雲端部署，但不再更新協力廠商共用雲端部署的內容。

有關最新的 Tableau Server 部署內容，請參閱 Tableau Server 說明中的[部署](https://help.tableau.com/current/server-linux/zh-tw/install.htm) 部分。

對於有存取權的客戶，我們建議使用 Tableau Cloud。有關更多詳細資訊，請參閱：

- [Tableau Cloud 手動移轉指南](https://help.tableau.com/current/guides/migration/zh-tw/emg_intro.htm)
- [Tableau Cloud 管理員試用版](https://help.tableau.com/current/server-linux/zh-tw/install.htm)
- [Tableau Cloud：管理員入門](https://www.tableau.com/zh-tw/learn/get-started/online-admin)

## 簡介

以下最佳作法能改善在雲端安裝 Tableau Server 的體驗。

- 參閱 Tableau Server 的[規劃您的部署](https://help.tableau.com/current/server-linux/zh-tw/plan.htm)部分。
- 參閱[在阿里雲上安裝 Tableau Server 的先決條件](https://help.tableau.com/current/server-linux/zh-tw/ts_alibaba_prerequisites.htm)。
- 參閱 Tableau Server [安全強化檢查清單](https://help.tableau.com/current/server-linux/zh-tw/security_harden.htm)。
- 如果您不熟悉該雲端環境，請使用[阿里雲免費試用](https://www.alibabacloud.com/tc/campaign/free-trial)熟悉該雲端環境的操作方式，再到阿里雲上部署 Tableau Server。
- 閱讀並瞭解阿里雲上的[網路拓撲](https://www.alibabacloud.com/help/tc/doc-detail/34217.htm)，以及如何構建該拓撲。

## 降低成本

阿里雲以即付即用方式提供雲端服務。成本由您執行的服務以及您使用服務的時間總長而定。不同執行個體類型和規模組合的成本不同。有關服務定價的詳情，請參閱[阿里雲價格](https://www.alibabacloud.com/tc/pricing)。您可以使用[阿里雲價格計算器](https://www.alibabacloud.com/tc/pricing-calculator#/)來估算您的每月總成本。

為幫助您持續監控及控制使用成本，您可以針對阿里雲設定計費通知，讓系統在您每個月的阿里雲成本達到預先設定的支出閾值時，寄送電子郵件通知您。

1. 在阿里雲管理主控台中，按一下 \[帳單管理\]。
2. 在 \[帳戶概觀\] 頁面上，按一下 \[每月支出通知\] 旁的 \[設定\]。
3. 在 \[每月支出通知\] 對話方塊中，開啟每月支出通知，輸入支出閾值，然後設定支出達到您設定的閾值時，系統應通知的電子郵件收件者。
4. 按一下 \[儲存\]。

有關如何追蹤支出的詳情，請參閱阿里巴巴網站的[如何查看執行個體支出？](https://www.alibabacloud.com/help/tc/doc-detail/106929.htm)（英文）。