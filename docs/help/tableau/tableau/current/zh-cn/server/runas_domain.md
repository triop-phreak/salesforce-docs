---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 03de6eea7d48df9df6abd53dd068a6f6d265e1145526493ab707aa4d5e023610
title: Active Directory 部署的域信任要求
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/server/runas_domain.md
canonical_url: https://help.tableau.com/current/server/zh-cn/runas_domain.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0a3b0146958303622211a9ba08bebab75086e1cc58c30f1afd405f3f3ee3eeb8
description: Understand domain trust requirements for Active Directory deployments of Tableau Server.
---
[跳转到主要内容](#main-content)

# Active Directory 部署的域信任要求

在跨多个域（位于相同 Active Directory 林或不同林中）的 Active Directory 环境中运行 Tableau Server 时，某些 Tableau 功能依赖于域之间的信任关系。例如，某些管理员在独立于部署服务器应用程序（例如 Tableau Server）的域的其他域中管理用户。在其他组织中，外部合作伙伴或组织中的不同合作伙伴可能会共用 Tableau Server 部署。最后，Tableau Server 连接到的经过 Windows 身份验证的数据源（例如 SQL Server、MSAS 或 Oracle）也可能在其他域中。

如果可行，我们建议在与 Tableau Server 交互的所有域之间配置双向信任。如果不可行，可将 Tableau Server 配置为支持已配置了单向信任的用户身份验证。在这种情况下，如果安装了 Tableau Server 的域配置为信任用户帐户所在的域，则支持域之间的单向信任。

下图显示安装了 Tableau Server 的域与用户帐户所在域之间的单向信任：

![两个三角形，一个标记为“users.lan”，另一个标记为“dev.local”，其中有一个指向前者的箭头，表示“信任”。](/tableau/current/zh-cn/server/zh-cn/Img/runas_oneway_trust.png)

在此方案中，Tableau Server 位于 dev.local 域中，并会将 users.lan Active Directory 域中的用户导入 Tableau Server。此方案需要单向信任；具体而言，dev.local 域配置为信任 users.lan 域。users.lan 域中的用户可使用其标准 Active Directory 凭据访问 dev.local 中的 Tableau Server。但是，在用户使用昵称记录之前，您可能需要在 Tableau Server 上更新域昵称。有关详细信息，请参阅 [Tableau 知识库](http://kb.tableau.com/articles/Issue/users-from-new-domain-unable-to-log-in-and-do-not-appear-in-user-list?lang=zh-cn)。

为此方案配置 Tableau Server 时，请在安装过程中指定主用户域。请参见[配置初始节点设置](https://help.tableau.com/current/server/zh-cn/config_general.htm)。为了确保 Tableau Server 可以连接到其他 Active Directory 域，您还必须通过使用 TSM 设置 `wgserver.domain.accept_list` 选项来指定 Tableau Server 连接到的其他域。有关详细信息，请参见[wgserver.domain.accept\_list](https://help.tableau.com/current/server/zh-cn/cli_configuration-set_tsm.htm#wgserver-domain-acceptlist)。

运行身份服务帐户帐户还必须对将从中导入用户的每个域具有查询（读取）访问权限。

**注意：**在某些情况下，如果运行身份服务帐户没有权限查询用户所在的辅助域，则可能需要使用对所有用户域都有权限的帐户配置 ldap 绑定。在执行此操作时，我们建议使用 gssapi 绑定代替简单绑定。有关详细信息，请参见[LDAP 与 GSSAPI (Kerberos) 绑定](https://help.tableau.com/current/server/zh-cn/plan_identity_store.htm#gssapi)。

此单向信任方案中支持 Kerberos 单点登录。

查看 [使用外部身份存储的部署中的用户管理](https://help.tableau.com/current/server/zh-cn/users_manage_ad.htm)以了解多个域、域命名、NetBIOS 和 Active Directory 用户名格式会对 Tableau 用户管理产生怎样的影响。

### 在单向信任方案中连接到实时数据

在单向信任方案中，连接到 Tableau Server 的用户可连接到云中托管的实时数据，或者任何其他不依赖于 Windows 身份验证的本地数据源上的实时数据。

要求 Windows 身份验证的数据源可能有其他身份验证要求，这些要求会使方案复杂化，或者可能会使 Tableau Server 用户无法连接。这是因为 Tableau Server 为此类数据源的身份验证使用用户运行身份服务帐户。如果在与使用 Windows 身份验证的数据源不同的其他域中运行 Tableau Server，请验证用于 Tableau Server 的用户运行身份服务帐户是否能访问数据源。