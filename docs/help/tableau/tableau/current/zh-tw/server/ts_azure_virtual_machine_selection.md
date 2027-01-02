---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 702b9e4fb324b648fafa3cd8f015bf005999886e5e4892ba3a11005f76c1c2ee
title: 選取 Microsoft Azure 虛擬機器類型和大小
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server/ts_azure_virtual_machine_selection.md
canonical_url: https://help.tableau.com/current/server/zh-tw/ts_azure_virtual_machine_selection.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1319d4dfa351dc8b33cea549384e5ac616cbc967b8e44f6e1a03a8c0f75c7cbe
description: 我們會繼續支援共用雲端部署，但不再更新協力廠商共用雲端部署的內容。
---
[跳至主要內容](#main-content)

# 選取 Microsoft Azure 虛擬機器類型和大小

## 這是封存內容

我們會繼續支援共用雲端部署，但不再更新協力廠商共用雲端部署的內容。

有關最新的 Tableau Server 部署內容，請參閱 Tableau Server 說明中的 [部署](https://help.tableau.com/current/server/zh-tw/install.htm)部分。

對於有存取權的客戶，我們建議使用 Tableau Cloud。有關更多詳細資訊，請參閱：

- [Tableau Cloud 手動移轉指南](https://help.tableau.com/current/guides/migration/zh-tw/emg_intro.htm)
- [Tableau Cloud 管理員試用版](https://help.tableau.com/current/server-linux/zh-tw/install.htm)
- [Tableau Cloud：管理員入門](https://www.tableau.com/zh-tw/learn/get-started/online-admin)

## 簡介

Microsoft Azure 提供多種類型各種大小的 VM 對應。為您的工作負載選取正確的 VM 對應是成功部署 Tableau Server 的一個重要因素。您可以從大量的 Microsoft Azure VM 對應中進行選取。有關所有可用 VM 影像類型和大小的完整清單，請參閱 Microsoft Azure 網站上的[虛擬機器系列](https://azure.microsoft.com/zh-tw/pricing/details/virtual-machines/series/)。

請務必選取可執行 Tableau Server 的對應。VM 映像必須滿足 Tableau Server [硬體指南](http://www.tableau.com/zh-tw/products/techspecs#server)（至少需要 8 個內核和 128 GB RAM）。我們建議您選取支援 Azure [進階儲存體](https://docs.microsoft.com/zh-tw/azure/virtual-machines/windows/premium-storage)的執行個體。

64 位元的 Tableau Server 至少需要一個 4 核 CPU（相當於 8 個 Azure vCPU）和 64 GB RAM。但是，對於單一 Microsoft Azure VM 生產執行個體，強烈建議總共使用 8 個 CPU 內核（16 個 Azure vCPU）和 128GB RAM。

## 用於開發、測試和生產環境的典型 VM 類型和大小

- D 系列 – D13、D14、D16
- DS 系列 – DS13、DS14

**附註：**我們建議您使用帶有進階儲存體的 DS 系列 VM，它最適合於資料庫和其他高效能應用程式。通常，D16s\_v3 或 DS13\_V2 執行個體是好的選取。對於測試和概念驗證目的，您可能會發現具有四個內核的虛擬機器是可接受的（例如 DS13\_V2）。

在 RAID 0 設定中使用兩個或三個磁碟，以便在單一卷上獲得足夠的每秒輸入/輸出操作數 (IOPS) 來提供高磁碟輸送量。分區為單一卷的兩個磁碟為未託管存放庫的附加節點提供了足夠好的效能。如果在單一電腦上執行 Tableau Server，請使用分區為單一卷的三個驅動器 (RAID 0) 來提供增強磁碟效能，因為該電腦上將發生更多的磁碟操作。

## 單一生產執行個體的推薦規格

<table style="max-width: 100%;" class="simple-table"><colgroup><col><col><col class="TableStyle-Basic-Border-Column-Column1" style="width: 20%;"><col class="TableStyle-Basic-Border-Column-Column1" style="width: 65%;"><col class="TableStyle-Basic-Border-Column-Column1" style="width: 15%;"></colgroup><tbody><tr><th>組件/資源</th><th colspan="10">Microsoft Azure</th></tr><tr><td><p>CPU</p></td><td colspan="10"><p>16 個 vCPU 核心</p></td></tr><tr><td><p>作業系統</p></td><td colspan="10"> <div><table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><thead><tr class="TableStyle-Basic-Border-Head-Header1"><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">&nbsp;</th><th class="TableStyle-Basic-Border-HeadE-Column1-Header1" style="text-align: center;">2021.3.0 - 2023.3.0</th><th class="TableStyle-Basic-Border-HeadD-Column1-Header1" style="text-align: center;">2023.3.1 - 2026.2.x</th></tr></thead><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Windows Server 2016</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;"><img src="https://help.tableau.com/current/server/zh-tw/Img/greencheckmark.png" alt=""></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="text-align: center;"><img src="https://help.tableau.com/current/server/zh-tw/Img/greencheckmark.png" alt=""></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Windows Server 2019 (x64)</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;"><img src="https://help.tableau.com/current/server/zh-tw/Img/greencheckmark.png" alt=""></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="text-align: center;"><img src="https://help.tableau.com/current/server/zh-tw/Img/greencheckmark.png" alt=""></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Windows Server 2022</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1" style="text-align: center;"><strong>附註：</strong>&nbsp;Windows Server 2022 <em>不受</em> 2023.3.1之前的版本支援。從 2023 年 4 月開始，2023.3.1 之前 Windows 上所有版本的 Tableau Server 安裝程式都會阻止在 Windows 2022 上安裝。</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1" style="text-align: center;"><img src="https://help.tableau.com/current/server/zh-tw/Img/greencheckmark.png" alt=""></td></tr></tbody></table></div></td></tr><tr><td><p>記憶體</p></td><td colspan="10"><p>128+ GB RAM（每個 vCPU 4GB RAM）</p></td></tr><tr><td><p>儲存</p></td><td colspan="10"><p>兩種容量：</p><p>作業系統的容量為 30-50 GiB</p><p>Tableau Server 為 100 GiB 或更大容量</p></td></tr><tr><td><p>儲存體類型</p></td><td colspan="10"><p>進階儲存體 P20 (512GB)++</p><p>有關詳情，請參閱 Microsoft Azure 網站上的 <a href="https://docs.microsoft.com/zh-tw/azure/virtual-machines/windows/premium-storage" target="_blank">VM 的高效能進階儲存體和託管磁碟</a>。</p></td></tr><tr><td><p>磁碟延遲</p></td><td colspan="10"><p>小於或等於 20ms，這是由 Windows 中<b></b>的 <b>Avg. Transfer disk/sec</b> 效能計數器測量的。</p></td></tr></tbody></table>