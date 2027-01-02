---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 93c29ba3835924fbec780b6ddaba2f412b9032d3147a18d5c60c8eb5d324b726
title: 活动日志租户事件类型参考
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/online/activity_log_tenant_schema.md
canonical_url: https://help.tableau.com/current/online/zh-cn/activity_log_tenant_schema.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b54bfb49da1cc40cc2ec8cfa25d0ae4bbf426a643f16553a801a8daa2d647bb9
description: Reference of Activity Log tenant event types and attributes for auditing activity in Tableau Cloud.
products:
  - Tableau Advanced Management
---
[跳转到主要内容](#main-content)

# 活动日志租户事件类型参考

本主题描述了活动日志租户事件类型和属性。有关站点事件的信息，请参见[活动日志站点事件类型参考](https://help.tableau.com/current/online/zh-cn/activity_log_schema.htm)。

## 事件类型详细信息

以下内容描述了活动日志中的租户事件类型和属性。使用右侧按字母顺序排列的事件类型列表，或使用 **ctrl/cmd-f** 直接转到您想到的关键字。

**注意：**事件的时间戳以 ISO 8601 UTC 格式记录。

## 通用属性

下表包含所有活动日志租户事件的通用属性。对于特定于事件的属性，请查看本主题中的各个事件表。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td>eventId</td><td>字符串</td><td>事件的唯一标识符</td></tr><tr><td>eventOutcome</td><td>字符串</td><td>表示操作的最终结果。可能的值包括：<ul><li><b>success：</b>尝试的操作已成功完成。</li><li><b>unauthorized：</b>发起用户无权执行该操作。</li><li><b>client_error：</b>由于客户端/调用方的原因，操作失败。例如，API 请求参数无效、客户端连接超时或限制。</li><li><b>internal_error：</b>由于意外的内部错误，操作失败。</li></ul></td></tr><tr><td>eventOutcomeReason</td><td>字符串</td><td>提供有关事件结果的更多详细信息</td></tr><tr><td>eventProcessedTime</td><td>字符串</td><td>事件在活动日志中可用时的时间戳。若要查看事件发生时间的时间戳，请使用 <code>eventTime</code> 属性。</td></tr><tr><td>eventTime</td><td>字符串</td><td>事件发生时间的时间戳</td></tr><tr><td>eventType</td><td>字符串</td><td>事件的类型</td></tr><tr><td>eventVersion</td><td>字符串</td><td>事件的架构版本</td></tr><tr><td>initiatingSessionId</td><td>字符串</td><td>发起操作的用户会话的 ID</td></tr><tr><td>initiatingUrl</td><td>字符串</td><td>与发起操作的请求关联的 URL，例如调用的 REST API 端点的 URL。</td></tr><tr><td>initiatingUserAgent</td><td>字符串</td><td>与发起操作的请求关联的用户代理 HTTP 标头</td></tr><tr><td>initiatingUserDisplayName</td><td>字符串</td><td>发起操作的用户的显示名称</td></tr><tr><td>initiatingUserEmail</td><td>字符串</td><td>发起操作的用户的电子邮件地址</td></tr><tr><td>initiatingUserId</td><td>字符串</td><td>发起操作的用户的 ID</td></tr><tr><td>initiatingUserIpAddress</td><td>字符串</td><td>发起操作的请求的远程客户端 IP 地址。有效的 IPv4 或 IPv6 地址。</td></tr><tr><td>initiatingUserRole</td><td>字符串</td><td>允许发起用户执行操作的角色或权限级别</td></tr><tr><td>podUri</td><td>字符串</td><td>发生操作的 pod 的统一资源标识符 (URI)</td></tr><tr><td>siteId</td><td>字符串</td><td>发生操作的站点的 ID</td></tr><tr><td>siteName</td><td>字符串</td><td>发生操作的站点名称</td></tr><tr><td>siteUri</td><td>字符串</td><td>发生操作的站点的统一资源标识符 (URI)</td></tr><tr><td>tenantId</td><td>字符串</td><td>发生操作的租户的 ID</td></tr><tr><td>tenantName</td><td>字符串</td><td>发生操作的租户名称</td></tr><tr><td>tenantUri</td><td>字符串</td><td>发生操作的租户的统一资源标识符 (URI)</td></tr><tr><td>traceUuid</td><td>字符串</td><td>在批次中所有事件中都相同的自动生成的 UUID，例如单个用户操作更改的多个权限。</td></tr></tbody></table>

## batch\_revoke\_personal\_access\_token

当租户被暂停或删除，或者用户被移除时，会发生 `batch_revoke_personal_access_token` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td>patUserId</td><td>字符串</td><td>被撤销 PAT 的用户的 ID。如果整个租户的 PAT 被撤销，则不包括在内。</td></tr></tbody></table>

## batch\_revoke\_session

当与租户或用户关联的所有会话都被撤销时，会发生 `batch_revoke_sessions` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td>sessionUserId</td><td>字符串</td><td>会话被撤销的用户的 ID。如果整个租户的会话被撤销，则不包括在内。</td></tr></tbody></table>

## create\_or\_update\_oidc\_config

当 OIDC 配置更改时，会发生 `create_or_update_oidc_config` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td>isSecretUpdated</td><td>布尔值</td><td>指示密文是否已更新。不会记录实际的密文值。此属性可帮助管理员跟踪组织中的变化，例如影响系统功能的变化或确保正确执行计划的密文轮换的变化。</td></tr><tr><td>newSettingsValue</td><td>字符串</td><td>新的 OIDC 配置设置</td></tr><tr><td>oldSettingsValue</td><td>字符串</td><td>以前的 OIDC 配置设置</td></tr><tr><td>resourceId</td><td>字符串</td><td>OIDC 配置的资源 ID</td></tr></tbody></table>

## create\_or\_update\_saml\_config

当 SAML 配置更改时，会发生 `create_or_update_saml_config` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td>newSettingsValue</td><td>字符串</td><td>新的 SAML 配置设置</td></tr><tr><td>oldSettingsValue</td><td>字符串</td><td>以前的 SAML 配置设置</td></tr><tr><td>resourceId</td><td>字符串</td><td>SAML 配置的资源 ID</td></tr></tbody></table>

## create\_or\_update\_uat\_configuration

对统一访问令牌 (UAT) JSON Web 令牌 (JWT) 配置进行更改时，将发生 `create_or_update_uat_configuration` 事件。此事件用于跟踪安全合规性和故障排除的更改。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td>configId</td><td>字符串</td><td>UAT JWT 配置的唯一标识符 (UUID)</td></tr><tr><td>isSecretUpdated</td><td>布尔值</td><td>指示密文是否已更新。不会记录实际的密文值。此属性可帮助管理员跟踪公钥或 jwks_uri 值的更改。</td></tr><tr><td>issuer</td><td>字符串</td><td>JWT 颁发者声明值。用于标识受配置更改影响的 IdP。</td></tr><tr><td>newSettingsValue</td><td>字符串</td><td>新的 UAT JWT 配置设置。这些值经过 JSON 序列化，并且不包括敏感键，例如 publicKey 和 publicKeyActive。</td></tr><tr><td>oldSettingsValue</td><td>字符串</td><td>以前的 UAT JWT 配置设置。这些值经过 JSON 序列化，并且不包括敏感键，例如 publicKey 和 publicKeyActive。</td></tr></tbody></table>

## create\_personal\_access\_token

生成个人访问令牌 (PAT) 时，会发生 `create_personal_access_token` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td>expiresAt</td><td>字符串</td><td>PAT 到期时的时间戳。如果创建尝试失败，则不包括在内。</td></tr><tr><td>tokenId</td><td>字符串</td><td>创建的 PAT 的 ID。如果创建尝试失败，则不包括在内。</td></tr><tr><td>tokenName</td><td>字符串</td><td>PAT 的名称</td></tr></tbody></table>

## create\_private\_connection

创建专用连接时，会发生 `create_private_connection` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td>description</td><td>字符串</td><td>专用连接的描述</td></tr><tr><td>endpointServiceName</td><td>字符串</td><td>专用连接的 AWS 端点服务名称</td></tr><tr><td>名称</td><td>字符串</td><td>专用连接的名称</td></tr><tr><td>privateConnectionId</td><td>字符串</td><td>创建的专用连接的 ID</td></tr><tr><td>region</td><td>字符串</td><td>创建专用连接的 AWS 区域</td></tr></tbody></table>

## create\_site

在租户中创建站点时，会发生 `create_site` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td colspan="3">此事件仅使用通用属性。有关详细信息，请参见本主题中的<a href="#common-attributes">通用属性</a>。</td></tr></tbody></table>

## create\_tenant

创建租户时，会发生 `create_tenant` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td colspan="3">此事件仅使用通用属性。有关详细信息，请参见本主题中的<a href="#common-attributes">通用属性</a>。</td></tr></tbody></table>

## create\_user

在租户中创建新用户时，会发生 `create_user` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td>email</td><td>字符串</td><td>添加到租户的用户的电子邮件</td></tr><tr><td>language</td><td>字符串</td><td>添加到租户的用户的语言代码</td></tr><tr><td>locale</td><td>字符串</td><td>添加到租户的用户的区域设置代码</td></tr><tr><td>userId</td><td>字符串</td><td>添加到租户的用户的唯一标识符</td></tr><tr><td>userName</td><td>字符串</td><td>添加到租户的用户的用户名</td></tr></tbody></table>

## create\_uat\_revocation

将 JSON Web 令牌 (JWT) 添加到阻止列表时，将发生 `create_uat_revocation` 事件。此事件用于跟踪安全合规性和访问控制的更改。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td>revokedJwtRecords</td><td>字符串</td><td>已添加到阻止列表的 JWT 记录的 JSON 数组。每条记录包含“jti”(JWT ID) 和“exp”（以 Unix 纪元秒为单位的到期时间戳）。</td></tr></tbody></table>

## delete\_oidc\_config

当删除 OIDC 配置时，会发生 `delete_oidc_config` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td>idpConfigurationId</td><td>字符串</td><td>IdP 配置的 ID</td></tr><tr><td>idpConfigurationName</td><td>字符串</td><td>IdP 配置的名称</td></tr><tr><td>resourceId</td><td>字符串</td><td>OIDC 配置的资源 ID</td></tr></tbody></table>

## delete\_private\_connection

在租户中删除私有连接时，会发生 `delete_private_connection` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td>privateConnectionId</td><td>字符串</td><td>删除的私有连接的 ID</td></tr></tbody></table>

## delete\_saml\_config

当删除 SAML 配置时，会发生 `delete_saml_config` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td>idpConfigurationId</td><td>字符串</td><td>IdP 配置的 ID</td></tr><tr><td>idpConfigurationName</td><td>字符串</td><td>IdP 配置的名称</td></tr><tr><td>resourceId</td><td>字符串</td><td>SAML 配置的资源 ID</td></tr></tbody></table>

## delete\_site

从租户中删除站点时，会发生 `delete_site` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td colspan="3">此事件仅使用通用属性。有关详细信息，请参见本主题中的<a href="#common-attributes">通用属性</a>。</td></tr></tbody></table>

## delete\_tenant

删除租户时，会发生 `delete_tenant` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td colspan="3">此事件仅使用通用属性。有关详细信息，请参见本主题中的<a href="#common-attributes">通用属性</a>。</td></tr></tbody></table>

## delete\_user

从租户中删除用户时，会发生 `delete_user` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td>email</td><td>字符串</td><td>移除的用户的电子邮件</td></tr><tr><td>userId</td><td>字符串</td><td>移除的用户的 ID</td></tr><tr><td>userName</td><td>字符串</td><td>移除的用户的用户名</td></tr></tbody></table>

## delete\_uat\_configuration

为身份提供程序 (IdP) 移除 JSON Web 令牌 (JWT) 配置时，将发生 `delete_uat_configuration` 事件。此事件用于跟踪安全合规性和访问监视的更改。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td>configId</td><td>字符串</td><td>已删除 UAT JWT 配置的唯一标识符 (UUID)</td></tr><tr><td>issuer</td><td>字符串</td><td>已删除配置的 JWT 颁发者声明值。用于标识受影响的 IdP。</td></tr></tbody></table>

## delete\_uat\_revocation

从阻止列表中删除 JSON Web 令牌 (JWT) 时，将发生 `delete_uat_revocation` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td>jti</td><td>字符串</td><td>从阻止列表中删除的 JWT ID</td></tr></tbody></table>

## get\_sites

当请求租户下的站点列表时，会发生 `get_sites` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td colspan="3">此事件仅使用通用属性。有关详细信息，请参见本主题中的<a href="#common-attributes">通用属性</a>。</td></tr></tbody></table>

## get\_users

当请求租户或站点内的用户列表时，会发生 `get_user` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td colspan="3">此事件仅使用通用属性。有关详细信息，请参见本主题中的<a href="#common-attributes">通用属性</a>。</td></tr></tbody></table>

## jwt\_login

使用 JSON Web 令牌 (JWT) 登录 Tableau Cloud Manager (TCM) 时，会发生 `jwt_login` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td>jti</td><td>字符串</td><td>JWT ID 声明。用于在登录 TCM 时跟踪令牌。</td></tr><tr><td>jwtType</td><td>字符串</td><td>用于登录请求的 JWT 类型</td></tr><tr><td>newSessionId</td><td>字符串</td><td>登录请求创建的会话的 ID。对于失败的登录尝试，不包括此属性。</td></tr></tbody></table>

## list\_personal\_access\_tokens

当请求 Tableau Cloud Manager (TCM) 中所有有效的个人访问令牌 (PAT) 时，会发生 `list_personal_access_tokens` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td colspan="3">此事件仅使用通用属性。有关详细信息，请参见本主题中的<a href="#common-attributes">通用属性</a>。</td></tr></tbody></table>

## merge\_tenant

当 Tableau Cloud Manager 租户合并到另一个租户时，会发生 `merge_tenant` 事件。通过这种合并，云管理员可以管理一个租户下的所有站点并从统一治理中受益。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td>sourceTenantId</td><td>字符串</td><td>合并操作中源租户的 ID</td></tr><tr><td>sourceTenantName</td><td>字符串</td><td>合并操作中的源租户名称</td></tr><tr><td>sourceTenantUri</td><td>字符串</td><td>合并操作中源租户的统一资源标识符 (URI)</td></tr></tbody></table>

## migrate\_site

将站点迁移到租户时，会发生 `migrate_site` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td colspan="3">此事件仅使用通用属性。有关详细信息，请参见本主题中的<a href="#common-attributes">通用属性</a>。</td></tr></tbody></table>

## personal\_access\_token\_login

使用个人访问令牌 (PAT) 登录 Tableau Cloud Manager 时，会发生 `personal_access_token_login` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td>newSessionId</td><td>字符串</td><td>此登录请求创建的会话的 ID。如果登录失败，则不包括在内。</td></tr><tr><td>tokenId</td><td>字符串</td><td>用于登录的 PAT 的 ID</td></tr><tr><td>tokenName</td><td>字符串</td><td>PAT 的名称</td></tr></tbody></table>

## reactivate\_site

重新激活租户中的站点时，会发生 `reactivate_site` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td colspan="3">此事件仅使用通用属性。有关详细信息，请参见本主题中的<a href="#common-attributes">通用属性</a>。</td></tr></tbody></table>

## revoke\_personal\_access\_token

在 Tableau Cloud Manager 中撤销个人访问令牌 (PAT) 时，会发生 `revoke_personal_access_token` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td>tokenId</td><td>字符串</td><td>已撤销 PAT 的 ID</td></tr><tr><td>tokenName</td><td>字符串</td><td>PAT 的名称</td></tr></tbody></table>

## revoke\_session

当用户因会话撤销而注销时（例如用户明确注销或会话过期），会发生 `revoke_session` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td colspan="3">此事件仅使用通用属性。有关详细信息，请参见本主题中的<a href="#common-attributes">通用属性</a>。</td></tr></tbody></table>

## site\_capacity\_change

当特定站点的容量分配更改时，会发生 `site_capacity_change` 事件。每个事件适用于一种容量类型。更改多个容量会为每个容量生成一个单独的事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td>capacityName</td><td>字符串</td><td>已更改的容量类型的规范名称</td></tr><tr><td>newCapacityAmount</td><td>整数</td><td>分配给站点的新容量</td></tr><tr><td>oldCapacityAmount</td><td>整数</td><td>以前分配给站点的容量</td></tr></tbody></table>

## site\_capacity\_default\_change

在租户级别更改默认站点容量分配时，会发生 `site_capacity_default_change` 事件。默认值适用于添加到租户的新站点，并且不会更改现有站点。由于更改设置租户默认值而不是修改特定站点，因此 `siteId`、`siteName` 和 `siteUri` 属性为 null。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td>capacityName</td><td>字符串</td><td>已更改的容量类型的规范名称</td></tr><tr><td>newCapacityAmount</td><td>整数</td><td>新的默认容量</td></tr><tr><td>oldCapacityAmount</td><td>整数</td><td>之前的默认容量</td></tr></tbody></table>

## site\_limits\_change

当站点角色（Creator、Explorer 或 Viewer（查看者））的站点级许可证容量限制发生变化时，会发生 `site_limits_change` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td>newCreatorCapacity</td><td>整数</td><td>Creator 站点角色限制的新值。如果新限制是默认云限制，则不包括在内。</td></tr><tr><td>newCreatorCapacityIsDefaultCloudLimit</td><td>布尔值</td><td>新的 Creator 限制已设置为默认云限制</td></tr><tr><td>newExplorerCapacity</td><td>整数</td><td>Explorer 站点角色限制的新值。如果新限制是默认云限制，则不包括在内。</td></tr><tr><td>newExplorerCapacityIsDefaultCloudLimit</td><td>布尔值</td><td>新的 Explorer 限制已设置为默认云限制</td></tr><tr><td>newViewerCapacity</td><td>整数</td><td>Viewer（查看者） 站点角色限制的新值。如果新限制是默认云限制，则不包括在内。</td></tr><tr><td>newViewerCapacityIsDefaultCloudLimit</td><td>布尔值</td><td>新的 Viewer（查看者）限制已设置为默认云限制</td></tr><tr><td>oldCreatorCapacity</td><td>整数</td><td>Creator 站点角色限制的先前值。如果以前的限制是默认云限制，则不包括在内。</td></tr><tr><td>oldCreatorCapacityIsDefaultCloudLimit</td><td>布尔值</td><td>之前的 Creator 限制已设置为默认云限制</td></tr><tr><td>oldExplorerCapacity</td><td>整数</td><td>Explorer 站点角色限制的先前值。如果以前的限制是默认云限制，则不包括在内。</td></tr><tr><td>oldExplorerCapacityIsDefaultCloudLimit</td><td>布尔值</td><td>之前的 Explorer 限制已设置为默认云限制</td></tr><tr><td>oldViewerCapacity</td><td>整数</td><td>Viewer（查看者）站点角色限制的先前值。如果以前的限制是默认云限制，则不包括在内。</td></tr><tr><td>oldViewerCapacityIsDefaultCloudLimit</td><td>布尔值</td><td>之前的Viewer（查看者）限制已设置为默认云限制</td></tr></tbody></table>

## suspend\_site

当租户中的站点被暂停时，会发生 `suspend_site` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td>suspensionSource</td><td>字符串</td><td>站点暂停的来源</td></tr></tbody></table>

## tcm\_activity\_log\_access

访问 Tableau Cloud Manager (TCM) 活动日志数据时，会发生 `tcm_activity_log_access` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td>eventProcessedTimeEnd</td><td>字符串</td><td>访问数据的结束时间（基于事件的处理时间戳）。如果未包括，则假定已访问所有可用数据。</td></tr><tr><td>eventProcessedTimeStart</td><td>字符串</td><td>访问数据的开始时间（基于事件的处理时间戳）。如果未包括，则假定已访问所有可用数据。</td></tr><tr><td>eventTypeAccessed</td><td>字符串</td><td>访问的事件类型。如果未包括，则假定已访问所有可用数据。</td></tr></tbody></table>

## track\_private\_connection\_usage

`track_private_connection_usage` 事件监视租户中的专用连接使用情况，每小时记录一次数据。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td>endpointId</td><td>字符串</td><td>专用连接的虚拟私有云 (VPC) 端点 ID</td></tr><tr><td>endpointServiceName</td><td>字符串</td><td>专用连接的 AWS 端点服务名称</td></tr><tr><td>endpointServiceRegion</td><td>字符串</td><td>专用连接的 AWS 端点服务区域</td></tr><tr><td>usageQuantity</td><td>长整数</td><td>通过专用连接传输的数据量（以字节为单位）。此值反映了日志条目前一小时的使用情况。</td></tr></tbody></table>

## update\_personal\_access\_token

更新个人访问令牌 (PAT) 时，会发生 `update_personal_access_token` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td>expiresAt</td><td>字符串</td><td>PAT 到期时的时间戳</td></tr><tr><td>tokenId</td><td>字符串</td><td>创建的 PAT 的 ID。如果创建尝试失败，则不包括在内。</td></tr><tr><td>tokenName</td><td>字符串</td><td>PAT 的名称</td></tr></tbody></table>

## update\_private\_connection

更新私有连接时，会发生 `update_private_connection` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td>newDescription</td><td>字符串</td><td>专用连接的新描述</td></tr><tr><td>newSiteIds</td><td>字符串</td><td>新专用连接站点 ID 的逗号分隔列表。</td></tr><tr><td>oldDescription</td><td>字符串</td><td>专用连接的先前描述</td></tr><tr><td>oldSiteIds</td><td>字符串</td><td>以前的专用连接站点 ID 的逗号分隔列表。</td></tr><tr><td>privateConnectionId</td><td>字符串</td><td>更新的私有连接的 ID</td></tr></tbody></table>

## update\_session

当会话的到期时间更新时，会发生 `update_session` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td>expiresAt</td><td>字符串</td><td>会话的新过期时间</td></tr></tbody></table>

## update\_tenant

当租户名称或状态更新时，会发生 `update_tenant` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td>newStatus</td><td>字符串</td><td>更新后的租户状态</td></tr><tr><td>newTenantName</td><td>字符串</td><td>更新后的租户名称</td></tr><tr><td>newTenantOrg62Id</td><td>字符串</td><td>更新后的租户 Org62 ID</td></tr><tr><td>newTenantUri</td><td>字符串</td><td>更新后的租户统一资源标识符 (URI)</td></tr><tr><td>oldStatus</td><td>字符串</td><td>更新前的租户状态</td></tr><tr><td>oldTenantOrg62Id</td><td>字符串</td><td>更新前的租户 Org62 ID</td></tr></tbody></table>

## update\_user

当租户中的现有用户更新时，会发生 `update_user` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td>newEmail</td><td>字符串</td><td>用户的新电子邮件</td></tr><tr><td>newLanguage</td><td>字符串</td><td>用户的新语言代码</td></tr><tr><td>newLocale</td><td>字符串</td><td>用户的新区域设置代码</td></tr><tr><td>oldEmail</td><td>字符串</td><td>用户之前的电子邮件</td></tr><tr><td>oldLanguage</td><td>字符串</td><td>用户之前的语言代码</td></tr><tr><td>oldLocale</td><td>字符串</td><td>用户之前的区域设置代码</td></tr><tr><td>userId</td><td>字符串</td><td>添加的用户的唯一 ID</td></tr><tr><td>userName</td><td>字符串</td><td>添加到租户的用户的用户名</td></tr></tbody></table>

## update\_user\_site\_role

当用户对站点的访问权限通过添加、更改或删除其站点角色进行更新时，会发生 `update_user_site_role` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td>email</td><td>字符串</td><td>添加到租户的用户的电子邮件</td></tr><tr><td>newIdp</td><td>字符串</td><td>分配给站点用户的新身份验证方法，如果从站点中移除用户，则为 null。</td></tr><tr><td>newRole</td><td>字符串</td><td>用户在站点上的新角色，如果从站点上移除用户，则为 null。</td></tr><tr><td>oldIdp</td><td>字符串</td><td>先前分配给站点用户的身份验证方法，如果用户之前在站点上没有角色，则为 null。</td></tr><tr><td>oldRole</td><td>字符串</td><td>用户之前在站点上的角色，如果用户之前在站点上没有角色，则为 null。</td></tr><tr><td>userId</td><td>字符串</td><td>用户的唯一 标识符</td></tr><tr><td>userName</td><td>字符串</td><td>添加到站点的用户的用户名</td></tr></tbody></table>

## update\_user\_tenant\_role

通过添加、更改或移除云管理员角色来更新用户对租户的访问权限时，会发生 `update_user_tenant_role` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td>email</td><td>字符串</td><td>添加到租户的用户的电子邮件</td></tr><tr><td>newIdp</td><td>字符串</td><td>分配给租户用户的新身份验证方法，如果从租户中移除用户，则为 null。</td></tr><tr><td>newRole</td><td>字符串</td><td>用户在租户上的新角色，如果从租户中移除用户，则为 null。</td></tr><tr><td>oldIdp</td><td>字符串</td><td>先前分配给租户用户的身份验证方法，如果用户之前在租户中没有角色，则为 null。</td></tr><tr><td>oldRole</td><td>字符串</td><td>用户之前在租户上的角色，如果用户之前在租户上没有角色，则为 null。</td></tr><tr><td>userId</td><td>字符串</td><td>用户的唯一 标识符</td></tr><tr><td>userName</td><td>字符串</td><td>添加到租户的用户的用户名</td></tr></tbody></table>

## user\_login\_create\_session

当用户通过登录页面或其他交互式登录方式登录 Tableau Cloud Manager (TCM) 时，会发生 `user_login_create_session` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td>expiresAt</td><td>字符串</td><td>会话到期时的时间戳。如果创建尝试失败，则不包括在内。</td></tr><tr><td>idpId</td><td>字符串</td><td>IdP 的 ID，指示如何对用户进行身份验证。</td></tr><tr><td>idpName</td><td>字符串</td><td>IdP 的名称，指示如何对用户进行身份验证。</td></tr><tr><td>newSessionId</td><td>字符串</td><td>会话密钥的新 ID。如果创建尝试失败，则不包括在内。</td></tr></tbody></table>

## validate\_uat\_jwt

验证 JSON Web 令牌 (JWT) 时，会发生 `validate_uat_jwt` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td>configId</td><td>字符串</td><td>用于验证的 JWT 配置 ID</td></tr><tr><td>jti</td><td>字符串</td><td>JWT ID 声明。用于在登录时跟踪令牌。</td></tr><tr><td>jwtIssuer</td><td>字符串</td><td>JWT 颁发者 (iss) 声明</td></tr><tr><td>resourceId</td><td>字符串</td><td>传递到验证端点的资源的 ID。tenantId 或 siteId。</td></tr><tr><td>scope</td><td>字符串</td><td>用于授权的 JWT 范围声明</td></tr><tr><td>tokenExpirationTime</td><td>字符串</td><td>JWT 过期时间 (exp) 声明值</td></tr><tr><td>username</td><td>字符串</td><td>JWT 中包括的用户名</td></tr></tbody></table>