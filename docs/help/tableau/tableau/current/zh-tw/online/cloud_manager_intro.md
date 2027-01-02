---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 950de53ddf9b02c3e01312fe5df3f621aa9e849cb343686282449002ddec27d2
title: 使用 Tableau Cloud Manager
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/online/cloud_manager_intro.md
canonical_url: https://help.tableau.com/current/online/zh-tw/cloud_manager_intro.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ef952d36d2acac02cef67c22bcd83802e7c294b37445505ec23bced17a2e8cb6
description: Use Tableau Cloud Manager as a centralized management interface for overseeing Tableau Cloud sites.
---
[跳至主要內容](#main-content)

# 使用 Tableau Cloud Manager

Tableau Cloud Manager (TCM) 為管理員提供一個集中管理介面，用於監督其組織的 Tableau Cloud 站台。借助 TCM，雲端管理員可以從一個位置建立和編輯站台、管理使用者並監視多個站台的授權使用情況。TCM 中所做的任何變更都會在頂層或租用戶中套用，然後在所有關聯站台之間共用，從而確保簡化管理和控管。

有關 Tableau Cloud Manager REST API 功能的詳情，請參見[Tableau Cloud Manager REST API](https://help.tableau.com/current/api/cloud-manager/zh-tw/index.html)。

雲端管理員是唯一有權存取 Tableau Cloud Manager 的使用者，這是 TCM 中明確指派的角色。雖然大多數雲端管理員通常會存取單一 TCM 租用戶，但組織架構可能允許存取多個租用戶。

現在我們已經討論 TCM 的功能，接下來我們來探討它在 Tableau Cloud 中所管理的概念。

## 了解 Tableau Cloud 中的租用戶和站台管理

在開始使用 Tableau Cloud Manager (TCM) 之前，了解租用戶和站台的概念以了解 Tableau Cloud 的管理架構非常重要。

**租用戶：**Tableau Cloud 中的租用戶是包含組織的 Tableau Cloud 部署的頂層管理階層。將租用戶視為保存所有站台、使用者和授權的容器。雲端管理員透過 TCM 在此層級進行運作，確保對 Tableau Cloud 進行集中控制。在此結構中，TCM 充當設定多個站台變更的集中位置，例如新增或刪除使用者以及授權管理。

**站台：**相較之下，站台位於租用戶之下，可被視為特定團隊、部門或專案的工作空間或專用環境。每個站台都有自己的一組內容、使用者和權限，由站台管理員管理。雖然站台管理員可以控制其各個站台，包括管理工作簿、資料來源和使用者存取權限，但他們在租用戶層級設定的約束內進行運作。站台提供協作和分析的重點區域，而無需暴露租用戶的管理功能。

![](/tableau/current/zh-tw/online/zh-tw/Img/tcm_tenant_sites.png)

總而言之，租用戶是承載所有站台的管理階層，站台是團隊可以獨立工作的封閉環境。這種架構允許在租用戶層級進行集中控制，並在站台層級進行靈活管理，使組織能夠有效率且安全地調整 Tableau Cloud 的使用。

## 此區段的其他文章