---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f121ed1809be6ba67b124a808904ea643ad25f79891d2ed3cdafe947bbd1189a
title: Tableau Cloud 手動移轉指南
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/guides/migration/emg_intro.md
canonical_url: https://help.tableau.com/current/guides/migration/zh-tw/emg_intro.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3f124b4e7c2a0ae296ecd279c271607ed968761db7b5ad89e874b6d9171fb8a6
description: 本指南會介紹如何將 Tableau Server 部署手動移轉到 Tableau Cloud。簡而言之，若管理員執行少於 100 位使用者的 Tableau Server，並且熟悉完全手動的自助式移轉流程，本指南很有用。
---
[跳至主要內容](#main-content)

# Tableau Cloud 手動移轉指南

本指南會介紹如何將 Tableau Server 部署手動移轉到 Tableau Cloud。簡而言之，若管理員執行少於 100 位使用者的 Tableau Server，並且熟悉完全手動的自助式移轉流程，本指南很有用。

若您有更多使用者，並且資料要求更複雜，您可能會受益於與[專業服務或經驗豐富的移轉合作夥伴](https://www.tableau.com/zh-tw/solutions/tableau-migration)合作，以移轉到 Tableau Cloud。再往下，本主題會指導您如何規劃移轉。

但首先，讓我們確保您瞭解為何移轉到 Tableau Cloud 對您的組織來說可能是明智之舉。

## 為何移轉有意義

若為一小群使用者執行單一 Tableau Server，那麼將作業移轉到 Tableau Cloud 幾乎不可能不節省時間和金錢。移轉到 Tableau Cloud 的最大優勢是節省時間，而對於我們大多數人來說，往往時間緊缺。若您是一名資料科學家或分析師，發現自己意外地執行了 Tableau Server 安裝，請移轉並恢復您的資料！

那麼更大的組織呢？如果您的組織有超過 100 個使用者，那麼您無疑也將受益於大規模節省的成本和時間。Tableau Cloud 專為處理大型組織而建立，但本指南並非如此。如果您想移轉更大的組織，請查看 [Tableau Cloud 移轉](https://www.tableau.com/zh-tw/solutions/tableau-migration)在這裡您可以了解有關與專業服務或經驗豐富的移民合作夥伴合作的更多資訊。

對於許多組織而言，Tableau Cloud 速度更快，可靠性更高，與您目前為維持 Tableau Server 正常執行所耗費的心力相比，讓您更省心省力。您將永遠不需要面對一次又一次重大的伺服器升級，或者甚至維護版本更新，正如您所知，這種更新實際上只是以另一個名義悄悄進行的升級。Tableau Cloud 執行的始終是最新的版本，並且具有最新的功能。提供的服務兼具可靠性和效能。移轉流程結束後，使用 Tableau Cloud 時，只需花費時間管理使用者和資料。就這麼簡單。您無需對服務錯誤進行疑難排解或梳理記錄檔，並重新啟動。

與客戶經理一起計算支援使用者的成本。在評估總體成本時，請記住，每使用者授權支出的單一指標並不能提供 SAAS 和自託管伺服器之間的同類比較。如果不包括管理 Tableau Server 所花費的時間以及更新或租賃硬體的資本成本，則這種比較尤其貧乏。在 Cloud 中執行單一伺服器的年度成本可能超過 10,000 美元。當然，任何分析都必須包括維護、定期更新和疑難排解的人員配置成本。

### 深入研究

- 有關移轉到 Tableau Cloud 的快速相關評估，請參閱部落格貼文：[我應該將我的分析移轉到 Tableau Cloud 嗎？](https://www.tableau.com/zh-tw/blog/should-i-move-my-analytics-cloud)
- 有關從內部部署或自我託管移轉至 Tableau Cloud 之優點的更多資訊，請參閱 GigaOm 的研究文章[CxO 決策簡介：SaaS 商業智慧平台](https://portal.gigaom.com/report/cxo-decision-brief-saas-business-intelligence-platforms)。
- 有關詳細介紹現實世界中的成本節約與效能改進的案例研究，請參閱 [Splunk 移轉至 Tableau Cloud 消除伺服器管理開銷並提高儀表板效能](https://www.tableau.com/zh-tw/solutions/customer/splunk-migrates-tableau-cloud-eliminates-server-admin-overhead)。

## 移轉無意義的情況

以下清單描述繼續管理自己的 Tableau Server 執行個體，而不是進行移轉才有意義的情境。我們致力於不斷改進 Tableau Cloud，並將在發佈新功能時更新此清單，以彌補這些差距。但是，在決定移轉之前，請務必驗證 Tableau Cloud 是否滿足您的要求。在進行移轉之前，請務必驗證您的要求。

- **法規和資料常駐：**您的企業運營空間必須遵守 Tableau Cloud 尚未滿足的法規（例如，FedRAMP、PCI 等）或資料常駐要求。請[查看我們目前的合規性清單](https://compliance.salesforce.com/en/services/tableau-cloud)，並經常返回查看，以瞭解新認證何時可用。
- **資料來源**：您的組織所依賴的資料解決方案不適用於 Tableau Cloud、不受 Tableau Bridge 支援，或者超出您的擁有權範圍以相容的方式進行擷取。此類資料來源的範例包括多維資料集資料來源、自訂連接器、已封裝的 Tableau 連接器 (.taco) 檔案等。下一個主題[規劃移轉](https://help.tableau.com/current/guides/migration/zh-tw/cloud_migration_part1.htm)將介紹 Tableau Cloud 中可用的其他受支援的資料來源和選項。您也可以免費下載免費的 [Tableau Cloud 移轉技術準備評估](https://exchange.tableau.com/products/921)，了解您目前正在使用哪些資料來源以及 Tableau Cloud 是否為其提供支援。
- **站台容量：**若您的資料超過 1 TB，請查看 [Tableau Cloud 的 Advanced Management](https://help.tableau.com/current/online/zh-tw/itm_intro.htm)。否則，請核查 [Tableau Cloud 站台容量](https://help.tableau.com/current/online/zh-tw/to_site_capacity.htm)，優化所有必要的彙總。[Tableau Cloud 移轉技術準備評估](https://exchange.tableau.com/products/921)可幫助您確定需要彙總的資產。
- **驗證：**若需要 LDAP 用於外部身分存放區、Kerberos 驗證或 Kerberos 委派驗證。
- **資料管理**：Tableau Bridge 不支援 Tableau Prep 流程。若需要使用 Tableau Prep 流程對私人網路後面的資料進行自動資料更新，請參閱[如何以 Tableau Cloud 的內部部署資料執行 Tableau Prep Conductor 流程](https://kb.tableau.com/articles/howto/how-to-run-tableau-prep-conductor-flows-with-on-premises-data-in-tableau-cloud?lang=zh-tw)。Tableau Bridge 也不支援使用 Python 的 Tableau Prep 流程。

## 誰應閱讀本指南

本指南為要移轉到 Tableau Cloud 的個人或團隊編寫。本指南專用於擁有 100 位或更少使用者的 Tableau Server 安裝。本指南提供的逐步手動流程可讓您的組織在一或兩週內從 Tableau Server 移轉到 Tableau Cloud 中的全功能站台。

在 Tableau Cloud 中移轉並建立核心管理功能（身分/使用者、站台設定、驗證、資料連線等）後，可以與組織中的建立者共用大部分內容移轉。「Creator」是擁有基於 Creator 角色授權的使用者。您（管理員）或您的 Creator 可以移轉內容，具體取決於您的目標。出於此原因，我們建立了大量與移轉相關的內容，您可以用於指導您的 Creator。移轉內容的使用者需要擁有 Creator 授權和對 [Tableau Desktop](https://www.tableau.com/zh-tw/products/desktop) 的存取權。如果 Creator 要移轉 Tableau Prep 流程，那麼他們也必須安裝 Tableau Prep Builder。

## 移轉後

在本指南中，我們將盡力涵蓋盡可能多的 Tableau Cloud 平台內容，但管理員無法代表其終端使用者設定某些功能。移轉完成後，使用者將需要對其內容進行一些更新。還有一些功能最好在 Tableau Cloud 中重新建立，從而受益於使用雲端原生功能。

### Tableau Cloud 中的功能差異

如前所述，就管理而言，相比管理您自己的 Tableau Server，執行 Tableau Cloud 的勞動力密集程度要低得多。您可以在 Tableau Server 說明主題_從 Tableau Server 移轉至 Tableau Cloud 的技術注意事項_（[Windows](https://help.tableau.com/current/server/zh-tw/migrate_server_to_cloud_overview.htm) | [Linux](https://help.tableau.com/current/server-linux/zh-tw/migrate_server_to_cloud_overview.htm)）中找到功能差異摘要清單。以下是一些最常見的項目。

- 在 Tableau Cloud 中，作為管理員，您無權直接存取 _Tableau Server 存放庫_ （[Windows](https://help.tableau.com/current/server/zh-tw/server_process_repository.htm) | [Linux](https://help.tableau.com/current/server-linux/zh-tw/server_process_repository.htm)）。相反地，可以使用[管理員洞察](https://help.tableau.com/current/online/zh-tw/adminview_insights_manage.htm)來瞭解 Tableau 環境中的即時情況，包括目前的授權狀態和效能。
- Tableau Cloud 不提供訪客存取。而是使用 [已連線應用程式](https://help.tableau.com/current/online/zh-tw/connected_apps.htm)擴大存取。
- 雖然不支援完全自訂字型功能，但可以將一組 Google 字型用於已發佈內容。
- Tableau Cloud 使用租用戶和站台模型進行管理。使用 [Tableau Cloud Manager](https://help.tableau.com/current/online/zh-tw/cloud_manager_intro.htm)，可以在租用戶上建立多個站台，類似於在 Tableau Server 上的操作。預設情況下，最多可以建立 3 個 Tableau Cloud 站台。此容量會根據您購買的 Tableau 版本的不同而增加 - [Enterprise](https://help.tableau.com/current/online/zh-tw/to_tab_enterprise_features.htm) 版本最多可建立 10 個站台，而 [Tableau+](https://help.tableau.com/current/online/zh-tw/to_tab_plus_features.htm) 版本最多可建立 50 個站台。

執行 [Tableau Cloud 移轉技術準備評估](https://exchange.tableau.com/products/921)，了解在移轉至 Tableau Cloud 前是否有任何可能需要調整的用例。

### 終端使用者需要完成的工作

管理員無法代表他們的終端使用者設定某些功能，或者這些功能需要以手動方式進行重新設定。我們已單獨提供一份完整的清單作為[終端使用者移轉檢查清單](https://help.tableau.com/current/guides/migration/zh-tw/cloud_migration_part7.htm)，以便您可以直接與使用者共用，但這些工作包括：

- Webhook
- 內嵌解決方案更新
- 更新 REST API 指令碼
- 設定分析擴充功能

## 版本相容性

 作為一般規則，我們的文件基於最近至目前版本的 Tableau Server，但由於本指南中涵蓋的流程不是以程式設計方式進行的移轉或自動移轉，因此我們預計從較舊版本的 Tableau Server 移轉到 Tableau Cloud 不會出現問題。嚴格來說，在管理設定方面，本指南中的流程更像是「移植」，而不是「移轉」。

## 授權

Tableau Cloud 使用基於角色的訂閱授權。Tableau Server 支援基於角色的訂閱授權和舊版定價模式。若使用不同的（較早的）授權模式，請聯絡 Tableau 客戶團隊，以將授權轉換為基於角色的訂閱。

## 其他支援

閱讀本材料後，您可能會決定不自己進行手動移轉，而寧願將其交給專家。若是這樣，請聯絡我們[經驗豐富的移轉合作夥伴](https://www.tableau.com/zh-tw/solutions/tableau-migration#partners)之一，瞭解他們可以如何幫助您加速移轉到 Tableau Cloud。

## 移轉工作流程

本指南根據移轉到 Tableau Cloud 的分步流程進行編排：

1. [規劃移轉](https://help.tableau.com/current/guides/migration/zh-tw/cloud_migration_part1.htm)
2. [建立和設定 Tableau Cloud 站台](https://help.tableau.com/current/guides/migration/zh-tw/cloud_migration_part2.htm)
3. [移轉虛擬連線](https://help.tableau.com/current/guides/migration/zh-tw/cloud_migration_part2-5.htm)
4. [將資料來源、工作簿和 Prep 流程移轉到 Tableau Cloud](https://help.tableau.com/current/guides/migration/zh-tw/cloud_migration_part3.htm)
5. [為 Tableau Cloud 重新建立重新整理排程](https://help.tableau.com/current/guides/migration/zh-tw/cloud_migration_part4.htm)
6. [為移轉的使用者設定權限和內容存取權](https://help.tableau.com/current/guides/migration/zh-tw/cloud_migration_part5.htm)
7. [將剩餘使用者新增到 Tableau Cloud](https://help.tableau.com/current/guides/migration/zh-tw/cloud_migration_part6.htm)
8. [終端使用者移轉檢查清單](https://help.tableau.com/current/guides/migration/zh-tw/cloud_migration_part7.htm)