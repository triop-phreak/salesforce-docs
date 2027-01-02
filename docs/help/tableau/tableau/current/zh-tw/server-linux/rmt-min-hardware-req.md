---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 511f26c040b25bf21add9c339260b09f45776f6f9a9fdea46f7b95bf44e31559
title: 最低硬體需求/推薦設定 - Resource Monitoring Tool
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server-linux/rmt-min-hardware-req.md
canonical_url: https://help.tableau.com/current/server-linux/zh-tw/rmt-min-hardware-req.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d9a66de4191c54222c33bcc836b415a1984d421e7f92067c20a92b1a97b4bdda
description: Minimum hardware requirements and recommendations for the Resource Monitoring Tool.
products:
  - Tableau Advanced Management
---
[跳至主要內容](#main-content)

# Tableau Resource Monitoring Tool 的最低硬體需求和推薦設定

Tableau Resource Monitoring Tool 處理從 Tableau Server 安裝收集的監視資料的所有處理、彙總、儲存和 Web 介面。

## RMT 伺服器最低硬體建議

對於生產用途，在其上安裝 Resource Monitoring Tool 的電腦應滿足或超過以下硬體建議：

- 8 個實體 CPU 核心 (16 vCPU)
- CPU 必須支援 SSE4.2 和 POPCNT 指令集
- 64GB RAM
- 用於 RMT 伺服器的 500GB 磁碟空間
- SSD 磁碟或類似的效能

對於與上面指定的最低硬體相符的 RMT 伺服器安裝，Resource Monitoring Tool 可以為 Tableau Server 部署提供效能報告，每小時可處理多達 10,000 個檢視。

對於每小時檢視負載較多或背景作業數量非常多的部署，可能會出現資料延遲。在這些情況下，可能需要升級硬體。  

## Resource Monitoring Tool 代理程式 - 資源利用率

Resource Monitoring Tool 代理程式會監視作業系統和 Tableau Server 處理序及記錄檔，並將效能指標與 Tableau 記錄資料傳送至 Resource Monitoring Tool，用於近即時處理。代理程式需要安裝在執行 Tableau Server 的每台電腦上。

在符合 [Tableau Server 的最低硬體需求和推薦設定](https://help.tableau.com/current/server-linux/zh-tw/server_hardware_min.htm#minimum-hardware-requirements-for-installation)的 Tableau Server 安裝上，預期會出現以下情況：

- 我們通常會看到代理程式平均使用 0-5% 的 CPU，並且很少出現高於該值的峰值。我們的效能目標是平均 10% 的 CPU 使用量或更低。
- 在 Tableau Server 活動較多的使其，代理程式一般使用量為 200 MB RAM 或更低，很少出現峰值。
- 建議安裝代理程式的電腦至少有 10 GB 的可用磁碟空間。

## 在雲端環境中安裝

Resource Monitoring Tool 可以安裝在您可能為 Tableau Server 使用的任何雲端環境內的虛擬機器上。安裝 RMT 伺服器的虛擬機器需要滿足[上述](#RMT)相同的最低硬體需求。

## 誰可以執行此動作

如要安裝 Resource Monitoring Tool，您必須具備以下所有身分：

- 在安裝Resource Monitoring Tool的電腦上具有管理員身分。
- Tableau Server 管理員。
- Resource Monitoring Tool 管理員。