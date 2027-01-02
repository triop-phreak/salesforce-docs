---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ca28451ac0ef8b4383d162e20e771224460ddcf3318379301d51078268a39105
title: 在 Google 雲端平台上安裝 Tableau Server 的最佳做法
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server-linux/ts_gcp_best_practices.md
canonical_url: https://help.tableau.com/current/server-linux/zh-tw/ts_gcp_best_practices.htm
source_site: help.tableau.com
content_type: documentation
content_hash: fe0858433897055e92012ed58c7526814928dffd47449e649a0211bd0d840e24
description: 我們會繼續支援共用雲端部署，但不再更新協力廠商共用雲端部署的內容。
---
[跳至主要內容](#main-content)

# 在 Google 雲端平台上安裝 Tableau Server 的最佳做法

## 這是封存內容

我們會繼續支援共用雲端部署，但不再更新協力廠商共用雲端部署的內容。

有關最新的 Tableau Server 部署內容，請參閱 Tableau Server 說明中的[部署](https://help.tableau.com/current/server-linux/zh-tw/install.htm) 部分。

對於有存取權的客戶，我們建議使用 Tableau Cloud。有關更多詳細資訊，請參閱：

- [Tableau Cloud 手動移轉指南](https://help.tableau.com/current/guides/migration/zh-tw/emg_intro.htm)
- [Tableau Cloud 管理員試用版](https://help.tableau.com/current/server-linux/zh-tw/install.htm)
- [Tableau Cloud：管理員入門](https://www.tableau.com/zh-tw/learn/get-started/online-admin)

## 簡介

以下最佳做法能夠改善在雲端安裝 Tableau Server 的體驗。

- 閱讀 Tableau Server 的[規劃您的部署](https://help.tableau.com/current/server-linux/zh-tw/plan.htm)部分。
- 閱讀[在 Google 雲端平台上安裝 Tableau Server 的先決條件](https://help.tableau.com/current/server-linux/zh-tw/ts_gcp_prerequisites.htm)。
- 閱讀 Tableau Server [安全強化檢查清單](https://help.tableau.com/current/server-linux/zh-tw/security_harden.htm)。
- 如果您不熟悉該雲端環境，請使用 [Google 雲端平台 Free Tier](https://cloud.google.com/free/) 熟悉該雲端環境中的操作，然後再在 Google 雲端平台上部署 Tableau Server。
- 閱讀 Google Cloud Platform [組織的最佳實務](https://cloud.google.com/docs/enterprise/best-practices-for-enterprise-organizations)。
- 閱讀並瞭解 Google 雲端平台上的[網路拓撲](https://cloud.google.com/vpc/docs/vpc)，以及如何構建該拓撲。

## 降低成本

Google 雲端平台以即付即用方式提供雲端服務。成本由您執行的服務以及您使用服務的時長確定。不同執行個體類型和規模組合的成本不同。有關服務定價的詳情，請參閱 [Google 雲端平台定價](https://cloud.google.com/pricing/)。可以使用 [Google 雲端平台定價計算器](https://cloud.google.com/products/calculator/)來估計您的每月總成本。您也可以使用 [Google 雲端平台 TCO 計算器](https://cloud.google.com/pricing?authuser=0&hl=fi#calculators)來比較本機成本和雲端成本。

為了幫助持續監控和控制使用成本，您可以使用針對 Google 雲端平台設定計費通知，以便在您的每月 Google 雲端平台成本達到預定義支出閾值時提醒您。有關詳情，請參閱 Google 網站上的 [設定預算和通知](https://support.google.com/cloud/answer/6293540?visit_id=0-636416330629139015-862362861&rd=1)。