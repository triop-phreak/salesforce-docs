---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 792ca81258562be60eb3dc6a666adf80c2bf9d1a2a6d491dbdeba7ad3ba6d2e2
title: 概念
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server-linux/rmt-concepts.md
canonical_url: https://help.tableau.com/current/server-linux/zh-tw/rmt-concepts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: abcdbfd99e97392dace1b1ba1362160589faf2f2a27242a1e0daec20ca2d7929
description: Understand core Resource Monitoring Tool concepts and terminology.
products:
  - Tableau Advanced Management
---
[跳至主要內容](#main-content)

# 概念

本文件會簡短說明一些 Tableau Resource Monitoring Tool 的核心概念，並定義一些您常見的術語。

為致力於符合本公司平等的價值觀，我們已盡可能變更非包容性術語。但是，您可能會繼續在 CLI 命令和選項以及其他執行個體中看到這些術語。有關詳情，請參閱[關於 Tableau 說明](https://help.tableau.com/current/tableau/zh-tw/about-tableau-help.htm)。

## 代理程式

Resource Monitoring Tool 代理程式會以背景服務的形式在您的每一台 Tableau 伺服器上執行。必須安裝在要監視的 Tableau Server 安裝中的所有節點上。

代理程式是一個輕量的程序，會監控其安裝所在之伺服器的 Tableau 活動及一般效能。其會將這些詳細資料回報至 Resource Monitoring Tool 伺服器。

## Resource Monitoring Tool 伺服器（RMT 伺服器）

Resource Monitoring Tool 伺服器託管使用者與之互動的 Web 應用程式。也會執行大部分的背景處理工作，以彙整和監控代理程式傳來的資料。我們將使用術語 **RMT 伺服器**來指代此元件。

## 環境

_環境_一詞用是用來指稱單一節點 Tableau Server 安裝，或是 Tableau Server 叢集。在 RMT 伺服器 Web 介面中，Tableau Server 的每個節點都稱為**伺服器**。

Resource Monitoring Tool 可以監控多個 Tableau Server 安裝。例如，您可能同時有生產和暫存用的 Tableau Server。在 Resource Monitoring Tool 中，您可以建立兩個環境（_生產_和_暫存_），並監控這兩個 Tableau Server 叢集。

## 環境狀態

_環境狀態_會指出目前 Tableau 環境的狀態。狀態是由事件的數量和類型以及 Tableau 各種程序的狀態所決定。下列各節會說明這些術語中各個狀態的意義。

#### 沒問題

![成功圖示。](/tableau/current/zh-tw/server-linux/zh-tw/Img/rmt-env-status-ok.png)

今日沒有發生警告或嚴重事件，且目前沒有任何失敗的程序。

#### 警告

![警告圖示。](/tableau/current/zh-tw/server-linux/zh-tw/Img/rmt-env-status-warning.png)

當下列任一情況成立時，環境即處於**警告**狀態：

- 今日發生至少一個警告事件。
- 某個程序**未經授權**。
- 某個程序**離線**。

#### 嚴重

![無圖示。](/tableau/current/zh-tw/server-linux/zh-tw/Img/rmt-env-status-critical.png)

當下列任一情況成立時，環境即處於**嚴重**狀態：

- 今日發生至少一個嚴重事件。
- 主要閘道**離線**。
- 某個程序的所有執行個體均**未經授權**。
- 某個程序的所有執行個體均**離線**。

## 伺服器

_伺服器_一詞是用來指稱 Tableau Server 安裝的每個節點。您在其上安裝 Resource Monitoring Tool 代理程式的每部電腦都會視為一台_伺服器_。