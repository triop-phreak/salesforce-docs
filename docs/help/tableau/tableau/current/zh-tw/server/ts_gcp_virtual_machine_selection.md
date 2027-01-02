---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 791aa48ae0fa04756dd6bf7e297fc472e96374b117645baff6dd5a7f1e371683
title: 選取 Google 計算引擎虛擬機器類型和大小
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server/ts_gcp_virtual_machine_selection.md
canonical_url: https://help.tableau.com/current/server/zh-tw/ts_gcp_virtual_machine_selection.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9f2c3a2333144943678c333e5caf6357781668e2531d6b88d8c2f33a2f92f9c9
description: 我們會繼續支援共用雲端部署，但不再更新協力廠商共用雲端部署的內容。
---
[跳至主要內容](#main-content)

# 選取 Google 計算引擎虛擬機器類型和大小

## 這是封存內容

我們會繼續支援共用雲端部署，但不再更新協力廠商共用雲端部署的內容。

有關最新的 Tableau Server 部署內容，請參閱 Tableau Server 說明中的 [部署](https://help.tableau.com/current/server/zh-tw/install.htm)部分。

對於有存取權的客戶，我們建議使用 Tableau Cloud。有關更多詳細資訊，請參閱：

- [Tableau Cloud 手動移轉指南](https://help.tableau.com/current/guides/migration/zh-tw/emg_intro.htm)
- [Tableau Cloud 管理員試用版](https://help.tableau.com/current/server-linux/zh-tw/install.htm)
- [Tableau Cloud：管理員入門](https://www.tableau.com/zh-tw/learn/get-started/online-admin)

## 簡介

Google 雲端平台提供Cloud Platform 提供多種類型大小不同的 Google 計算引擎 (GCE) 虛擬機器 (VM)。為您的工作負載選取正確的 VM 是成功部署 Tableau Server 的一個重要因素。您可以從大量的 VM 中進行選取。有關所有可用 VM 類型和大小的完整清單，請參閱 Google 網站上的[虛擬機器類型](https://cloud.google.com/compute/docs/machine-types)。

務必要選取可執行 Tableau Server 的 VM。VM 必須滿足 Tableau Server 硬體指南（至少 8 個內核和 128 GB RAM）。

64 位元的 Tableau Server 至少需要一個 4 核心 CPU（相當於 4 個 Google 計算引擎 vCPU）和 64 GB RAM。但是，對於單一生產 Google 計算引擎 VM，強烈建議總共使用 8 個 CPU 內核（16 個 Google 計算引擎 vCPU）和 128GB RAM。

Windows 作業系統會將這 16 個 vCPU 識別為 8 個核心，因此不會對授權有負面影響。

## 用於開發、測試和生產環境的典型 VM 類型和大小

- n2-standard-16

## 單一生產執行個體的推薦規格

<table style="max-width: 100%;" class="simple-table"><colgroup><col><col><col class="TableStyle-Basic-Border-Column-Column1" style="width: 20%;"><col class="TableStyle-Basic-Border-Column-Column1" style="width: 65%;"><col class="TableStyle-Basic-Border-Column-Column1" style="width: 15%;"></colgroup><tbody><tr><th>組件/資源</th><th colspan="10">Google Cloud Platform</th></tr><tr><td><p>CPU</p></td><td colspan="10"><p>16+ vCPU</p></td></tr><tr><td><p>作業系統</p></td><td colspan="10"> <div><table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><thead><tr class="TableStyle-Basic-Border-Head-Header1"><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">&nbsp;</th><th class="TableStyle-Basic-Border-HeadE-Column1-Header1" style="text-align: center;">2021.3.0 - 2023.3.0</th><th class="TableStyle-Basic-Border-HeadD-Column1-Header1" style="text-align: center;">2023.3.1 - 2026.2.x</th></tr></thead><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Windows Server 2016</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;"><img src="https://help.tableau.com/current/server/zh-tw/Img/greencheckmark.png" alt=""></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="text-align: center;"><img src="https://help.tableau.com/current/server/zh-tw/Img/greencheckmark.png" alt=""></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Windows Server 2019 (x64)</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;"><img src="https://help.tableau.com/current/server/zh-tw/Img/greencheckmark.png" alt=""></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="text-align: center;"><img src="https://help.tableau.com/current/server/zh-tw/Img/greencheckmark.png" alt=""></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Windows Server 2022</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1" style="text-align: center;"><strong>附註：</strong>&nbsp;Windows Server 2022 <em>不受</em> 2023.3.1之前的版本支援。從 2023 年 4 月開始，2023.3.1 之前 Windows 上所有版本的 Tableau Server 安裝程式都會阻止在 Windows 2022 上安裝。</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1" style="text-align: center;"><img src="https://help.tableau.com/current/server/zh-tw/Img/greencheckmark.png" alt=""></td></tr></tbody></table></div></td></tr><tr><td><p>記憶體</p></td><td colspan="10"><p>128+ GB RAM（每個 vCPU 4GB RAM）</p></td></tr><tr><td><p>儲存</p></td><td colspan="10"><p>兩種容量：</p><p>作業系統的容量為 30-50 GiB</p><p>Tableau Server 為 100 GiB 或更大容量</p></td></tr><tr><td><p>儲存體類型</p></td><td colspan="10"><p>SSD 永久性磁碟，200GB++</p><p>有關 SSD 永久性磁碟的詳情，請參閱 Google 雲端平台網站上的<a href="https://cloud.google.com/compute/docs/disks/">儲存體選項</a>。</p></td></tr><tr><td><p>磁碟延遲</p></td><td colspan="10"><p>小於或等於 20ms，這是由 Windows 中<b></b>的 <b>Avg. Transfer disk/sec</b> 效能計數器測量的。</p></td></tr></tbody></table>