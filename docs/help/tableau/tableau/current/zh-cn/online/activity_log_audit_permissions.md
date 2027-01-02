---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d3ddf0f63b4b17451e2fc1c6208b4143f248f68ea15c839d5f16b8a7e1ab0986
title: 使用活动日志审核权限
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/online/activity_log_audit_permissions.md
canonical_url: https://help.tableau.com/current/online/zh-cn/activity_log_audit_permissions.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 767a56a1ca7b7b5353a4a72ea943dfa6c930063565cadeb4d388fe4e3ddb77a7
description: Audit which users changed content permissions and access controls using Activity Log events.
products:
  - Tableau Advanced Management
---
[跳转到主要内容](#main-content)

# 使用活动日志审核权限

权限审核允许系统管理员监控哪些用户修改了对 Tableau 内容的访问控制。可通过两种方式修改权限控制： _明确的_ 更改（通过更改项目或内容项的权限能力）和 _有效_ 更改（通过更改用户站点角色、组成员身份、移动内容等）。所有这些更改都被记录下来，因此管理员可以证明安全和访问控制得到维护。

有关如何评估权限规则的详细信息，请参见[有效权限](https://help.tableau.com/current/online/zh-cn/permission_effective.htm)。

## 日志格式

修改用户或组对内容的访问权限的每个操作都将获得一个日志条目。每个日志条目都以 JSON 格式构建，具有代表不同信息片段的特定键。日志条目包含两部分：

- 元数据：包括有关操作发生的时间和地点以及执行操作的用户的信息。
- 操作：包含有关哪些内容的权限已更改、哪些功能已更改以及功能已更改为哪些值的信息。

**注意：**活动日志记录通过权限对话框 UI 和 REST API 所做的更改。有关 API 方法的详细信息，请参见[权限方法](https://help.tableau.com/current/api/rest_api/en-us/REST/rest_api_ref_permissions.htm)。

活动日志条目未格式化，并且日志中的键未按任何特定顺序排序。审核权限时，您可以将活动日志数据与其他数据源（例如[在线管理见解](https://help.tableau.com/current/online/zh-cn/adminview_insights.htm)）相结合，将 ID 链接到名称并使事件更易于解释。

### 示例

以下是一个示例日志条目，显示一个组被允许连接到一个数据源。

{  
"actorUserId": 39872,  
"actorUserLuid": "4e6b42bf-9040-4e60-b326-1c56a4fb96f8",  
"authorizableType": "DATASOURCE",  
"capabilityId": 32,  
"capabilityValue": "connect",  
"contentId": 2099835,  
"contentName": "Superstore ExtractNeal3",  
"eventTime": "2023-01-31T22:44:23.650058Z",  
"granteeId": 22,  
"granteeLuid": "dae0717a-d524-436d-b469-fadeaa22a5dd",  
"granteeType": "Group",  
"granteeValue": "GROUP\_ALLOW",  
"initiatingUserId": 39872,  
"initiatingUserLuid": "4e6b42bf-9040-4e60-b326-1c56a4fb96f8",  
"isError": false,  
"eventCategory": "security",  
"eventType": "set\_permissions",  
"eventVersion": "1.0",  
"permissionType": "explicit",  
"siteLuid": "b45e272d-10c7-49d5-9037-e53ce47dbf4e"  
}

日志条目捕获有关事件的基本信息，其中包括：

- `eventType` 显示发生了设置权限事件
- `permissionType` 显示对权限的明确更改
- `contentId` 显示修改的内容的 ID
- `authorizableType` 显示内容类型，在本例中为数据源
- `capabilityValue` 显示已更改的能力
- `granteeId` 显示受影响的被授权人
- `actorUserId` 显示执行更改的用户的 ID
- `eventTime` 显示更改的日期和时间

## 事件

日志条目包含权限更改的各种事件类型，例如 `content_owner_change`（当内容所有者发生变化时）或 `set_permissions`（当创建或更新权限规则时）。不同的操作会产生不同的事件。有关事件类型、属性及其记录时间的详细信息，请参见[活动日志站点事件类型参考](https://help.tableau.com/current/online/zh-cn/activity_log_schema.htm)。