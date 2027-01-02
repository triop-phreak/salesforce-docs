---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f00e6630167e1b9413d4cc3dff0625bc218722631839c9cac4ebf8d9fea8ec0e
title: 雲端管理員角色和工作
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/online/cloud_manager_admin.md
canonical_url: https://help.tableau.com/current/online/zh-tw/cloud_manager_admin.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7f068a34af6b9c1179bed12d4506f8a7bd3be373706972bc74aa3d0557007259
description: Understand the Tableau Cloud Manager cloud administrator role and how it differs from site admin.
---
[跳至主要內容](#main-content)

# 雲端管理員角色和工作

本主題概述雲端管理員的角色，醒目提示它與站台管理員角色的區別，並定義了 Tableau Cloud Manager (TCM) 中涉及的核心職責。

## 我們如何定義雲端管理員角色

雲端管理員負責監督組織中的 Tableau Cloud 站台。與管理特定站台設定和內容權限的站台管理員不同，雲端管理員在租用戶層級運作，處理更廣泛的職責，例如跨多個站台的使用者管理、授權監視和站台建立。有關 Tableau Cloud 中的租用戶和站台管理的詳情，請參見[了解 Tableau Cloud 中的租用戶和站台管理](https://help.tableau.com/current/online/zh-tw/cloud_manager_intro.htm#tenant-site-info)。

### 授權和存取

與傳統站台角色相比，雲端管理員的角色是獨特的。雲端管理員只能存取 Tableau Cloud Manager，且由於沒有站台存取權限，因此不會使用 Tableau Cloud 授權。如果需要站台存取，雲端管理員可以透過 TCM 為自己指派站台角色，從而獲得對租用戶內任何站台的存取權限。

## 雲端管理員的主要職責

以下是 Tableau Cloud Manager 中雲端管理員的主要職責：

- **跨站台管理使用者：**雲端管理員監督 Tableau Cloud 中所有站台的使用者，例如新增或移除使用者以及在租用戶層級調整站台角色。
- **跨站台大量上傳使用者：**雲端管理員可以匯入大量使用者並使用 CSV 檔案設定站台存取。大量上傳有利於管理大規模部署中跨多個站台的使用者存取。
- **追蹤整體授權：**雲端管理員透過設定站台角色限制來主動監視和管理 Tableau Cloud 授權，使站台管理員能夠將使用者新增至指定數量。
- **建立站台：**雲端管理員負責在 Tableau Cloud 中建立和刪除站台。他們透過指派名稱、區域和初始站台管理員來設定站台的初始架構。設定站台後，管理員職責將轉移給管理站台層級運作的站台管理員。

### 雲端管理員範圍之外的工作

雲端管理員專注於租用戶層級的管理，不直接處理特定站台的日常管理。要獲得站台存取權限並執行設定特定站台權限、管理內容和詳細自訂站台等任務，也必須為他們指派站台管理員角色。有關修改使用者站台成員資格的詳情，請參閱[管理使用者的站台成員資格](https://help.tableau.com/current/online/zh-tw/cloud_manager_users.htm#manage-site-membership)。

在本主題中，我們回顧雲端管理員和站台管理員角色之間的差異。即便如此，在組織中，同一個人可能會擔任這兩個角色。實際上，將採用最適合您的環境的方法來劃分這些職責。