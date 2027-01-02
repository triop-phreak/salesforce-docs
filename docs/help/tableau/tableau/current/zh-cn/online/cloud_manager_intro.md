---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: afe592a2262cddff8e91d5bb96be0c392ea5b27dda8e6b700dfa88cd64250269
title: 使用 Tableau Cloud Manager
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/online/cloud_manager_intro.md
canonical_url: https://help.tableau.com/current/online/zh-cn/cloud_manager_intro.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 170bc5bf1f439cdfa0f4fba39033e38939e2b57a5debbdbcc9fee2c17533ddd0
description: Use Tableau Cloud Manager as a centralized management interface for overseeing Tableau Cloud sites.
---
[跳转到主要内容](#main-content)

# 使用 Tableau Cloud Manager

Tableau Cloud Manager (TCM) 为管理员提供了一个集中管理界面，用于监督其组织的 Tableau Cloud 站点。通过 TCM，云管理员可以从一个位置创建和编辑站点、管理用户以及监控多个站点的许可证消耗情况。TCM 中所做的任何更改都将应用于顶层或租户，然后在所有相关站点之间共享，从而确保简化的管理和治理。

有关 Tableau Cloud Manager REST API 功能的信息，请参见 [Tableau Cloud Manager REST API](https://help.tableau.com/current/api/cloud-manager/zh-cn/index.html)。

云管理员是唯一有权访问 Tableau Cloud Manager 的用户，该角色是在 TCM 中明确分配的。虽然大多数云管理员通常访问单个 TCM 租户，但您的组织结构可能允许访问多个租户。

现在我们已经讨论了 TCM 的功能，让我们探索一下它在 Tableau Cloud 中管理的概念。

## 了解 Tableau Cloud 中的租户和站点管理

在进入 Tableau Cloud Manager (TCM) 之前，了解租户和站点的概念以了解 Tableau Cloud 的管理结构非常重要。

**租户：**Tableau Cloud 中的租户是包含您组织的 Tableau Cloud 部署的顶级管理层。将租户视为包含所有站点、用户和许可证的容器。云管理员通过 TCM 在此级别进行操作，确保对 Tableau Cloud 的集中控制。在这种结构中，TCM 作为集中位置来配置多个站点的更改，例如添加或删除用户和许可证管理。

**站点：**相比之下，站点属于租户，可以被视为特定团队、部门或项目的工作区或专用环境。每个站点都有自己的一套内容、用户和权限，由站点管理员进行管理。虽然站点管理员可以控制其各个站点，包括管理工作簿、数据源和用户访问，但他们在租户级别设置的限制范围内操作。站点为协作和分析提供了一个集中区域，但不公开租户的管理功能。

![](/tableau/current/zh-cn/online/zh-cn/Img/tcm_tenant_sites.png)

总而言之，租户是包含所有站点的管理层，站点是团队可以独立工作的封闭环境。这种结构允许在租户级别进行集中控制并在站点级别进行灵活管理，使组织能够高效、安全地扩展对 Tableau Cloud 的使用。

## 此部分中的其他文章