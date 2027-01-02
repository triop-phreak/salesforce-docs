---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a96ed112551eb60a7a465f0c4b273f7eb261c935c8f8c2e547bbe79a6f4e0499
title: 選取阿里雲 ECS 執行個體類型和大小
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server/ts_alibaba_virtual_machine_selection.md
canonical_url: https://help.tableau.com/current/server/zh-tw/ts_alibaba_virtual_machine_selection.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 760cd8a4bfb2ab5320c053d0df776758724b3edbada6e3b1fcce3a95f8bde878
description: 我們會繼續支援共用雲端部署，但不再更新協力廠商共用雲端部署的內容。
---
[跳至主要內容](#main-content)

# 選取阿里雲 ECS 執行個體類型和大小

## 這是封存內容

我們會繼續支援共用雲端部署，但不再更新協力廠商共用雲端部署的內容。

有關最新的 Tableau Server 部署內容，請參閱 Tableau Server 說明中的 [部署](https://help.tableau.com/current/server/zh-tw/install.htm)部分。

對於有存取權的客戶，我們建議使用 Tableau Cloud。有關更多詳細資訊，請參閱：

- [Tableau Cloud 手動移轉指南](https://help.tableau.com/current/guides/migration/zh-tw/emg_intro.htm)
- [Tableau Cloud 管理員試用版](https://help.tableau.com/current/server-linux/zh-tw/install.htm)
- [Tableau Cloud：管理員入門](https://www.tableau.com/zh-tw/learn/get-started/online-admin)

## 簡介

阿里雲提供多種不同大小的執行個體。為您的工作負載選取正確的執行個體，是成功部署 Tableau Server 的重要關鍵。您可以從大量執行個體中選擇。有關所有可用執行個體類型和大小的完整清單，請參閱阿里巴巴網站上的[執行個體類型系列](https://www.alibabacloud.com/help/tc/doc-detail/25378.htm)。

請務必選取可執行 Tableau Server 的執行個體。執行個體必須滿足 Tableau Server 硬體指南（至少 8 個核心和 128 GB RAM）。

64 位元的 Tableau Server 至少需要一個 2 核心 CPU（相當於阿里雲 Elastic Compute Service (ECS) 執行個體上 8 個 vCPU）和 64 GB RAM。不過，對於單一生產 ECS 執行個體，強烈建議總共使用 8 個 CPU 核心（ECS 執行個體上 16 個 vCPU）和 128 GB RAM。

Windows 作業系統會將這 16 個 vCPU 識別為 8 個核心，因此對授權沒有負面影響。

## 開發、測試和生產環境所需的典型執行個體類型和大小

- ecs.c5.4xlarge
- ecs.g5.4xlarge
- ecs.r5.4xlarge

**附註：**某些執行個體類型可能無法在所有地區使用。

## 單一生產執行個體的推薦規格

<table style="max-width: 100%;" class="simple-table"><colgroup><col><col><col class="TableStyle-Basic-Border-Column-Column1" style="width: 20%;"><col class="TableStyle-Basic-Border-Column-Column1" style="width: 65%;"><col class="TableStyle-Basic-Border-Column-Column1" style="width: 15%;"></colgroup><tbody><tr><th>組件/資源</th><th colspan="10">阿里雲</th></tr><tr><td><p>CPU</p></td><td colspan="10"><p>16+ vCPU</p></td></tr><tr><td><p>作業系統</p></td><td colspan="10"> <div><table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><thead><tr class="TableStyle-Basic-Border-Head-Header1"><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">&nbsp;</th><th class="TableStyle-Basic-Border-HeadE-Column1-Header1" style="text-align: center;">2021.3.0 - 2023.3.0</th><th class="TableStyle-Basic-Border-HeadD-Column1-Header1" style="text-align: center;">2023.3.1 - 2026.2.x</th></tr></thead><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Windows Server 2016</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;"><img src="https://help.tableau.com/current/server/zh-tw/Img/greencheckmark.png" alt=""></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="text-align: center;"><img src="https://help.tableau.com/current/server/zh-tw/Img/greencheckmark.png" alt=""></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Windows Server 2019 (x64)</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;"><img src="https://help.tableau.com/current/server/zh-tw/Img/greencheckmark.png" alt=""></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="text-align: center;"><img src="https://help.tableau.com/current/server/zh-tw/Img/greencheckmark.png" alt=""></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Windows Server 2022</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1" style="text-align: center;"><strong>附註：</strong>&nbsp;Windows Server 2022 <em>不受</em> 2023.3.1之前的版本支援。從 2023 年 4 月開始，2023.3.1 之前 Windows 上所有版本的 Tableau Server 安裝程式都會阻止在 Windows 2022 上安裝。</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1" style="text-align: center;"><img src="https://help.tableau.com/current/server/zh-tw/Img/greencheckmark.png" alt=""></td></tr></tbody></table></div></td></tr><tr><td><p>記憶體</p></td><td colspan="10"><p>128+ GB RAM（每個 vCPU 4GB RAM）</p></td></tr><tr><td><p>儲存</p></td><td colspan="10"><p>兩種容量：</p><p>作業系統的容量為 30-50 GiB</p><p>Tableau Server 為 100 GiB 或更大容量</p></td></tr><tr><td><p>儲存體類型</p></td><td colspan="10"><p>SSD 雲端磁碟</p><p>有關 SSD 雲端磁碟的詳情，請參閱阿里巴巴網站上的<a href="https://www.alibabacloud.com/help/tc/doc-detail/25383.htm" target="_blank">雲端磁碟和共用區塊儲存裝置</a>。</p></td></tr><tr><td><p>磁碟延遲</p></td><td colspan="10"><p>小於或等於 20ms，這是由 Windows 中<b></b>的 <b>Avg. Transfer disk/sec</b> 效能計數器所測量。</p><p>有關阿里雲之磁碟延遲及其與 IOPS 之間關係的詳情，請參閱阿里巴巴網站上的<a href="https://www.alibabacloud.com/help/tc/doc-detail/25382.htm" target="_blank">儲存參數和效能測試</a>。</p></td></tr></tbody></table>