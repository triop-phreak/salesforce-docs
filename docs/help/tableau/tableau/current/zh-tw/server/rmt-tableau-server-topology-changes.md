---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 01a895b3530471580a8c8d34555e06fe6d5b7074f80dd2da4e3efe11ee60d81f
title: Tableau Server 拓樸變更
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server/rmt-tableau-server-topology-changes.md
canonical_url: https://help.tableau.com/current/server/zh-tw/rmt-tableau-server-topology-changes.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0d830ebb9177a21be0bc6407cd89d19ee3877f76055b289b48de42b26ac3b3bb
description: Update the Resource Monitoring Tool after Tableau Server topology changes.
products:
  - Tableau Advanced Management
---
[跳至主要內容](#main-content)

# Tableau Server 拓樸變更

本文將協助您瞭解，在對 Tableau Server 進行某些拓樸變更時需執行哪些操作。變更包括：新增或移除節點、從節點新增或移除處理序以及變更節點上的處理序數。

## 新增節點

將新節點新增到 Tableau Server 時，必須在此節點上安裝代理程式。有關在 Tableau Server 叢集上安裝代理程式的詳情，請參閱[安裝 Tableau Resource Monitoring Tool](https://help.tableau.com/current/server/zh-tw/rmt-admin-installation.htm#installing-agent-on-multinode-tableau-server)。安裝代理程式之前，有關此節點的資訊將不會包含在報告中。

## 移除節點

從 Tableau Server 叢集中移除現有節點時，必須更新 RMT Server 上的環境。

**使用以下步驟來更新環境：**

1. 登入 RMT 伺服器 Web 介面。
2. 在**「管理」**功能表中，選擇**「環境」**。選擇應反映此變更的環境。
    
    ![Tableau Resource Monitoring Tool 管理員功能表。](/tableau/current/zh-tw/server/zh-tw/Img/rmt-admin-environment-menu.png)
3. 選擇**「編輯環境」**。此操作會開啟有關環境的更多詳細資訊。
    
    ![建立和編輯環境的按鈕。](/tableau/current/zh-tw/server/zh-tw/Img/rmt-env-edit.png)
4. 在**「伺服器」**索引標籤中，選取已從 Tableau Server 中刪除的節點，然後選擇**「刪除」**。
    
    附註：主機名稱應與節點的名稱或 IP 位址一致。
    
    ![Demo Dot 環境內的伺服器控制台。](/tableau/current/zh-tw/server/zh-tw/Img/rmt-remove-node.png)

## 重新註冊代理程式

在某些情況下，可能需要重新註冊代理程式。要將一個節點或整個 Tableau 叢集指向不同的環境時，可能會發生此類使用案例。另一個範例可能是，必須重新製作 Tableau Server 節點映像，並需要安裝和重新註冊代理程式。請使用以下說明重新註冊代理程式。

以下為重新註冊代理程式的兩種方法，具體取決於是否要保留監視歷程記錄資料：

1. 在 RMT 伺服器 Web 介面上，巡覽到**「管理」** -> **「環境」**。選取環境。在**「伺服器」**索引標籤中，按一下以編輯要在其上重新註冊代理程式的節點。這會顯示**「伺服器詳細資訊」**頁面。選取**「取消註冊」**，以在此環境上移除此節點的代理程式註冊。現在可以執行 rmtadmin register 命令並在此節點上註冊代理程式。此方法會保留從此節點收集的監視歷程記錄。
2. 在 RMT 伺服器 Web 介面上，巡覽到**「管理」** -> **「環境」**。選取環境。在**「伺服器」**索引標籤中，按一下「刪除」，以此環境上完全移除此節點的代理程式註冊。這還會移除在此節點上收集的監視歷程記錄資料。若不介意歷程記錄是否丟失，則可以使用此方法。例如，若您計劃將此節點指向新環境，則可以移除歷程記錄資料並重新開始。

**附註：**在 RMT 伺服器 Web 介面中，Tableau Server 中的每個節點都被稱為**「伺服器」**。整個 Tableau Server 構成一個環境。有關詳情，請參閱[概念](https://help.tableau.com/current/server/zh-tw/rmt-concepts.htm)

## 誰可以執行此動作

如要變更拓撲，您必須同時身兼 Tableau Server 管理員和 Resource Monitoring Tool 管理員。