---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8815ca8519714803976cea24dc7a4c9efef41ea8e32d05f28b40116e8617c1f2
title: 管理站点角色限制
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/server-linux/site_role_limit.md
canonical_url: https://help.tableau.com/current/server-linux/zh-cn/site_role_limit.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 87af42fbc01bc558d1e0b41e9c953b72779c8adad79b42aeac4dc32b5485e741
description: Set maximum license limits per site role on a Tableau Server site.
---
[跳转到主要内容](#main-content)

# 管理站点角色限制

服务器管理员可以创建站点角色限制，以设置可在给定站点上使用的每种类型许可证（Creator、Explorer 或 Viewer（查看者））的最大数量。服务器管理员设置站点角色限制后，站点管理员可以添加用户（从而自动消耗许可证），直至达到该站点角色限制。如果用户是服务器中多个站点的成员，则该用户将计入每个站点的角色限制，但将只消耗一个许可证（对应于他们在服务器上具有的最高站点角色）。服务器管理员不计入站点角色限制。

若要了解有关每个站点角色的能力的详细信息，请参见 Tableau Server 帮助[许可概述](https://help.tableau.com/current/server-linux/zh-cn/license_server_overview.htm#userbased-licenses)中的“基于用户的许可证”。 有关如何设置站点角色限制的信息（适用于服务器管理员），请参见[站点设置参考](https://help.tableau.com/current/server-linux/zh-cn/sites_add.htm)。

## 在站点上创建角色限制

在使站点管理员能够管理其用户之前，可以查看服务器许可证以确定如何跨服务器分配许可证，或为新用户将容量添加到服务器。

服务器管理员可以通过 Web UI 中的“设置”页面或通过 [REST API](https://help.tableau.com/v2020.1/api/rest_api/en-us/REST/rest_api_whats_new.htm#whats-new-rest-api-37-for-tableau-server-20201-and-tableau-online) 配置站点角色限制。

若要在站点上设置站点角色限制，请执行以下操作：

1. 转到站点的“设置”页面的“常规”选项卡。
    - 如果您有单个站点，请在侧边导航栏上依次单击“设置”和“常规”。
    - 如果您有多个站点，请选择要配置的站点，并依次单击“设置”和 “常规”。
2. 在“管理用户”下，指定服务器管理员和站点管理员可以添加和移除用户。
3. 在“限制用户数”下：选择“站点角色限制”
4. 为 Creator、Explorer 和 Viewer（查看者）设置限制。
5. 单击“保存”

服务器管理员可以在以下限制范围内设置站点角色限制：

- 站点角色限制不能超过服务器上已激活的该类型的许可证数
- 站点角色限制不能小于该站点已存在的该站点角色的用户数
- 如果为任何许可证类型设置了限制，则必须为每个许可证类型设置限制。
- 如果将角色的限制留空，则使用服务器许可证限制。

## 满足站点角色限制时

如果将用户以 Explorer 身份添加到站点，他们将消耗 Explorer 许可证，除非该站点已满足为 Explorer 设置的角色限制。发生这种情况时，可能会出现一些不同的情形：

- 如果较高层有可用许可证，用户将作为 Explorer 添加到站点，但将消耗 Creator 许可证。
- 如果没有更高许可证可用，则用户将作为“未授权”用户添加到站点。

如果用户使用的许可证与其给定站点角色不同（例如，使用 Explorer 许可证的 Viewer（查看者）），则站点角色限制会受到影响。在这种情况下，管理员可以取消对这些用户的许可，然后更新站点角色配额。有关如何排查许可问题的详细信息，请参见[许可疑难解答](https://help.tableau.com/current/server-linux/zh-cn/unlicensed.htm)。