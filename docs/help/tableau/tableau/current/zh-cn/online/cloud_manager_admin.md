---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3c982c0a5c8201507c880e727727ba74f69ef5853b59e9b3e18874ed01f83764
title: 云管理员角色和任务
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/online/cloud_manager_admin.md
canonical_url: https://help.tableau.com/current/online/zh-cn/cloud_manager_admin.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 418bb192d9ae7e673b818a4bdf90e2ff6293ec744b502909646aac264488cb64
description: Understand the Tableau Cloud Manager cloud administrator role and how it differs from site admin.
---
[跳转到主要内容](#main-content)

# 云管理员角色和任务

本主题概述了云管理员的角色，重点介绍了其与站点管理员角色的区别，并定义了 Tableau Cloud Manager (TCM) 中涉及的核心职责。

## 我们如何定义云管理员角色

云管理员负责监督您组织中的 Tableau Cloud 站点。与管理特定站点设置和内容权限的站点管理员不同，云管理员在租户级别进行操作，处理更广泛的职责，例如跨多个站点的用户管理、许可证监控和站点创建。有关 Tableau Cloud 中租户和站点管理的详细信息，请参见[了解 Tableau Cloud 中的租户和站点管理](https://help.tableau.com/current/online/zh-cn/cloud_manager_intro.htm#tenant-site-info)。

### 许可和访问

与传统站点角色相比，云管理员的角色是独一无二的。云管理员只能访问 Tableau Cloud Manager，并且由于他们没有站点访问权限，因此他们不会消耗 Tableau Cloud 许可证。如果需要站点访问权限，云管理员可以通过 TCM 为自己分配站点角色，从而获得租户内任何站点的访问权限。

## 云管理员的主要职责

以下是 Tableau Cloud Manager 中云管理员的主要职责：

- **跨站点管理用户：**云管理员监督 Tableau Cloud 内所有站点的用户，例如添加或移除用户以及在租户级别调整站点角色。
- **跨站点批量上载用户：**云管理员可以导入大量用户并使用 CSV 文件配置站点访问。批量上载有利于管理大规模部署中跨多个站点的用户访问。
- **跟踪整体许可证：**云管理员通过设置站点角色限制来主动监视和管理 Tableau Cloud 许可证，从而使站点管理员能够添加达到指定数量的用户。
- **创建站点：**云管理员负责在 Tableau Cloud 中创建和删除站点。他们通过指定名称、地区和初始站点管理员来设置站点的初始框架。配置站点后，管理责任将传递给管理站点级别操作的站点管理员。

### 云管理员范围之外的任务

云管理员专注于租户级别的管理，并不直接处理特定站点的日常管理。若要获得站点访问权限并执行设置特定站点权限、管理内容和详细自定义站点等任务，还必须为他们分配站点管理员角色。有关修改用户站点成员身份的详细信息，请参见[管理用户的站点成员身份](https://help.tableau.com/current/online/zh-cn/cloud_manager_users.htm#manage-site-membership)。

在本主题中，我们回顾了云管理员和站点管理员角色之间的区别。但是，在您的组织中，同一个人可能会担任这两个角色。实际上，您可以采用最适合您的环境的方法来划分这些责任。