---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d6bab5f8434dc582d2e29f804f1ee96c2bbc1f772de8f61cc7846fc1f8cc1340
title: 開始使用 Resource Monitoring Tool
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server/rmt-getting-started.md
canonical_url: https://help.tableau.com/current/server/zh-tw/rmt-getting-started.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6d4634c92b41667553132c2254e500ab371e1d2b40f8176e6c09a71992ffcc11
description: Get started with the Tableau Resource Monitoring Tool, including prerequisites.
products:
  - Tableau Advanced Management
---
[跳至主要內容](#main-content)

# 開始使用 Tableau Resource Monitoring Tool

本文將協助您開始使用 Tableau Resource Monitoring Tool。本文包含有關安裝 Resource Monitoring Tool 前所需準備之資訊的其他文章連結、升級連結和其他有用的資源。

為致力於符合本公司平等的價值觀，我們已盡可能變更非包容性術語。由於在某些地方變更術語可能會導致重大變更，我們會保留某些現有術語。因此，您可能會繼續在 CLI 命令和選項、安裝資料夾、設定檔案和其他執行個體中看到這些術語。有關詳情，請參閱[關於 Tableau 說明](https://help.tableau.com/current/tableau/zh-tw/about-tableau-help.htm)。

## 安裝前須知

### Tableau Server 的產品相容性

可以安裝 Resource Monitoring Tool，以監視受支援的 Tableau Server 版本。

下表列出 Resource Monitoring Tool(RMT) 與 Tableau Server 之間的版本相容性：

<table style="width: 90%; margin-left: 0; margin-right: auto;" class="simple-table"><colgroup><col><col><col></colgroup><thead><tr><th>RMT 版本</th><th>作業系統支援</th><th><span class="mc-variable Variables.TabsProductServer variable">Tableau Server</span> 版本</th></tr></thead><tbody><tr><td>2026.2.x</td><td>Windows、Linux</td><td>2024.2.x、2024.3.x、2025.1.x、2025.2.x、2025.3.x、2026.1.x、2026.2.x</td></tr><tr><td>2026.1.x</td><td>Windows、Linux</td><td>2024.1.x、2024.2.x、2024.3.x、2025.1.x、2025.2.x、2025.3.x、2026.1.x</td></tr><tr><td>2025.3.x</td><td>Windows、Linux</td><td><p>2022.3.x, 2023.1.x, 2023.3.x, 2024.2.x, 2025.1.x, 2025.3.x</p></td></tr><tr><td>2025.1.x、2025.2.x</td><td>Windows、Linux</td><td><p>2022.3.x、2023.1.x、2023.3.x、2024.2.x、2025.1.x</p></td></tr><tr><td>2024.2.x</td><td>Windows、Linux</td><td><p>2022.3.x、2023.1.x 、2023.3.x、2024.2.x</p></td></tr><tr><td>2023.3.x</td><td>Windows、Linux</td><td><p>2022.3.x 、2023.1.x、2023.3.x</p></td></tr><tr><td>2023.1.x</td><td>Windows、Linux</td><td><p>2022.3.x、2023.1.x</p></td></tr><tr><td>2022.3.x</td><td>Windows、Linux</td><td><p>2022.3.x</p></td></tr></tbody></table>

### Resource Monitoring Tool 伺服器（RMT 伺服器）與代理程式相容性

通常，我們建議您安裝相同版本的 RMT 伺服器和代理程式，以確保它們相容。若代理程式使用的版本與 RMT 伺服器版本不相容，則會記錄為嚴重事件。有關詳情，請參閱[代理程式事件](https://help.tableau.com/current/server/zh-tw/rmt-incidents-agents-unlicensed.htm)。

### 概念和術語

熟悉 Resource Monitoring Tool 主題中使用的概念與術語。有關詳情，請參閱[概念](https://help.tableau.com/current/server/zh-tw/rmt-concepts.htm)。

### 設定架構

Resource Monitoring Tool 有兩個主要元件：Resource Monitoring Tool 伺服器（RMT 伺服器）和代理程式。RMT 伺服器應安裝在其自己的電腦上，而代理程式則應安裝在 Tableau Server 叢集的每個節點上。有關設定架構的詳情，請參閱[安裝 Tableau Resource Monitoring Tool](https://help.tableau.com/current/server/zh-tw/rmt-admin-installation.htm)。

Resource Monitoring Tool 設定的高層檢視。本圖顯示三個節點 Tableau Server 叢集。

![圖表，說明生產和開發/測試的主要伺服器與 Tableau 伺服器叢集之間的關係。](/tableau/current/zh-tw/server/zh-tw/Img/rmt-setup-architecture.png)

### Resource Monitoring Tool 的最低硬體需求和推薦設定

Resource Monitoring Tool 處理從 Tableau Server 安裝收集的監視資料的所有處理、彙總、儲存和 Web 介面。對於生產用途，您安裝 Resource Monitoring Tool 的電腦至少應達到或超過最低硬體推薦設定。有關詳情，請參閱 [Tableau Resource Monitoring Tool 的最低硬體需求和推薦設定](https://help.tableau.com/current/server/zh-tw/rmt-min-hardware-req.htm)。

### Resource Monitoring Tool 的安裝前檢查清單

安裝 Resource Monitoring Tool 前，請先檢閱這些動作項目，並完成所有必要步驟：[安裝前檢查清單 - Tableau Resource Monitoring Tool](https://help.tableau.com/current/server/zh-tw/rmt-install-checklist.htm)

## 升級 Resource Monitoring Tool

如需有關如何升級 Resource Monitoring Tool 的指示，請參閱[升級 Resource Monitoring Tool](https://help.tableau.com/current/server/zh-tw/rmt-admin-upgrade.htm)。

## 疑難排解

在連絡支援部門之前，請務必查看我們的[疑難排解 Tableau Resource Monitoring Tool 問題](https://help.tableau.com/current/server/zh-tw/rmt-faq.htm)以尋求解答。

## 此區段的其他文章