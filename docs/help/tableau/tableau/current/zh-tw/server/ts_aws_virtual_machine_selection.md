---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c38240d039eb8cedfa5362a97d428abed6e46b762ec930dec266fb8b358e5284
title: 選取 AWS 執行個體類型和大小
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server/ts_aws_virtual_machine_selection.md
canonical_url: https://help.tableau.com/current/server/zh-tw/ts_aws_virtual_machine_selection.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1608d0adac9e33b155f17b86cc042aae3f8c7770abf668b7e4b4469eb69ad476
description: 我們會繼續支援共用雲端部署，但不再更新協力廠商共用雲端部署的內容。
---
[跳至主要內容](#main-content)

# 選取 AWS 執行個體類型和大小

## 這是封存內容

我們會繼續支援共用雲端部署，但不再更新協力廠商共用雲端部署的內容。

有關最新的 Tableau Server 部署內容，請參閱 Tableau Server 說明中的 [部署](https://help.tableau.com/current/server/zh-tw/install.htm)部分。

對於有存取權的客戶，我們建議使用 Tableau Cloud。有關更多詳細資訊，請參閱：

- [Tableau Cloud 手動移轉指南](https://help.tableau.com/current/guides/migration/zh-tw/emg_intro.htm)
- [Tableau Cloud 管理員試用版](https://help.tableau.com/current/server-linux/zh-tw/install.htm)
- [Tableau Cloud：管理員入門](https://www.tableau.com/zh-tw/learn/get-started/online-admin)

## 簡介

為您的工作負載選取正確的執行個體是成功部署 Tableau Server 的一個重要因素。您可以從大量的 Amazon EC2 執行個體類型中進行選取。有關所有可用執行個體類型和大小的完整清單，請參閱 AWS 網站上的 [Amazon EC2 執行個體類型](https://aws.amazon.com/ec2/instance-types/)。

64 位元的 Tableau Server 至少需要一個 4 核心 CPU（相當於 8 個 Azure vCPU）和 64 GB RAM。但是，對於單一 Amazon EC2 生產執行個體，強烈建議總共使用 8 個 CPU 內核（16 個 AWS vCPU）和 128GB RAM。

一個 AWS vCPU 是適用於 M4、M3、C5、C4、R4 和 R4 執行個體的單一超執行緒的雙執行緒 Intel Xeon 內核。考慮這一點的簡單方法是，一個 AWS vCPU 等於半個物理內核。因此，當選取 Amazon EC2 執行個體大小時，您應該將您購買或希望部署的內核數加倍。範例：您為 Tableau Server 購買了一個 8 內核授權（或者在保證 8 個內核的情況下需要支援足夠的活動使用者）。您應該選取具有 16 個 vCPU 的 Amazon EC2 執行個體類型。有關多少個 vCPU 相當於一個實體核心的詳情，請參閱 AWS 網站的 [Amazon EC2 和 RDS DB 執行個體類型提供的實體核心](https://aws.amazon.com/ec2/physicalcores/)。

Windows 作業系統會將這 16 個 vCPU 識別為 8 個核心，因此不會對授權有負面影響。

## 用於開發、測試和生產環境的典型執行個體類型和大小

- C5.4xlarge（僅適用於開發環境）
- M5.4xlarge（僅適用於開發或測試環境）
- R5.4xlarge（適用於開發、測試或生產環境）

**附註：**不支援將 Tableau Server 安裝在 Amazon EC2 T2 執行個體上。

有關已使用 Tableau Server 進行測試的多種 Amazon EC2 執行個體類型的效能比較，請參閱[EC2 速度的 Tableau](https://www.tableau.com/zh-tw/learn/whitepapers/tableau-speed-of-aws-ec2)。

### 單一生產執行個體的推薦規格

<table style="max-width: 100%;" class="simple-table"><colgroup><col><col><col class="TableStyle-Basic-Border-Column-Column1" style="width: 20%;"><col class="TableStyle-Basic-Border-Column-Column1" style="width: 65%;"><col class="TableStyle-Basic-Border-Column-Column1" style="width: 15%;"></colgroup><tbody><tr><th>組件/資源</th><th colspan="10">Amazon Web Services</th></tr><tr><td><p>CPU</p></td><td colspan="10"><p>16+ vCPU</p></td></tr><tr><td><p>作業系統</p></td><td colspan="10"> <div><table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><thead><tr class="TableStyle-Basic-Border-Head-Header1"><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">&nbsp;</th><th class="TableStyle-Basic-Border-HeadE-Column1-Header1" style="text-align: center;">2021.3.0 - 2023.3.0</th><th class="TableStyle-Basic-Border-HeadD-Column1-Header1" style="text-align: center;">2023.3.1 - 2026.2.x</th></tr></thead><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Windows Server 2016</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;"><img src="https://help.tableau.com/current/server/zh-tw/Img/greencheckmark.png" alt=""></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="text-align: center;"><img src="https://help.tableau.com/current/server/zh-tw/Img/greencheckmark.png" alt=""></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Windows Server 2019 (x64)</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;"><img src="https://help.tableau.com/current/server/zh-tw/Img/greencheckmark.png" alt=""></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="text-align: center;"><img src="https://help.tableau.com/current/server/zh-tw/Img/greencheckmark.png" alt=""></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Windows Server 2022</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1" style="text-align: center;"><strong>附註：</strong>&nbsp;Windows Server 2022 <em>不受</em> 2023.3.1之前的版本支援。從 2023 年 4 月開始，2023.3.1 之前 Windows 上所有版本的 Tableau Server 安裝程式都會阻止在 Windows 2022 上安裝。</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1" style="text-align: center;"><img src="https://help.tableau.com/current/server/zh-tw/Img/greencheckmark.png" alt=""></td></tr></tbody></table></div></td></tr><tr><td><p>記憶體</p></td><td colspan="10"><p>128+ GB RAM（每個 vCPU 4GB RAM）</p></td></tr><tr><td><p>儲存體</p></td><td colspan="10"><p>兩種容量：</p><p>作業系統的容量為 30-50 GiB</p><p>Tableau Server 為 100 GiB 或更大容量</p></td></tr><tr><td><p>儲存體類型</p></td><td colspan="10"><p>建議的 EBS（SSD (gp2) 或預配的 IOPS）</p></td></tr><tr><td><p>磁碟延遲</p></td><td colspan="10"><p>小於或等於 20ms，這是由 Windows 中<b></b>的 <b>Avg. Transfer disk/sec</b> 效能計數器測量的。</p></td></tr></tbody></table>