---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 420720b574115b31ce33bc83ce2a3a5c9e20843d6d16f82653790efc76d65091
title: 用户配置和组同步
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/blueprint/bp_active_directory_synchronization.md
canonical_url: https://help.tableau.com/current/blueprint/zh-cn/bp_active_directory_synchronization.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 175ead9bdb6d0c3e270f8691f9bb5580be0cc7e71c890a79ba20a75a048286da
description: Blueprint guidance on provisioning users and synchronizing Active Directory groups in Tableau.
---
[跳转到主要内容](#main-content)

# 用户配置和组同步

> [!TIP]
> 
> 此内容是T ableau Blueprint 的一部分，这是一个成熟度框架，允许您放大并改进组织使用数据来推动影响的方式。若要开始您的旅程，请参加我们的[评估](https://www.tableau.com/zh-cn/learn/webinars/tableaus-blueprint-self-assessment)。

## Tableau Server

如果您采用的是 Active Directory 身份验证，则应定期使用 Server 中“设置”页面的“常规”标签同步所有 Active Directory 组。如果在 Linux 上运行 Tableau Server，则使用 LDAP 身份存储区来配置和管理外部目录通信。在用户和组同步的上下文中，使用 LDAP 身份存储配置的 Tableau Server 等效于 Active Directory。Tableau Server 中的 Active Directory 同步功能可与正确配置的 LDAP 目录解决方案（[Windows](https://help.tableau.com/current/server/zh-cn/groups_globalsync.htm) | [Linux](https://help.tableau.com/current/server-linux/zh-cn/groups_globalsync.htm)）无缝配合。

## Tableau Cloud

使用身份提供程序 (IdP)，可以自动向 Tableau Cloud 中添加用户或从中移除用户，或者自动向组中添加成员或从中移除成员。Tableau Cloud 的 IdP 用户管理功能采用跨域身份管理系统 (SCIM) 标准；此标准是一种用于自动交换用户身份信息的开放式标准。目前 SCIM 支持 Okta 和 OneLogin 这两种 IdP。有关详细信息，请参见[通过外部身份提供程序自动进行用户配置和组同步](https://help.tableau.com/current/online/zh-cn/scim_config_online.htm)。