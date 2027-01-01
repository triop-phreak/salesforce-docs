---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 63b3a528b03100d7f2375c476a8acc2c0bbced9669113d323304b1e8d4172961
title: Platform Integration User
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_platform_integration_user.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_platform_integration_user.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 00e95c0800ed237c9555741169a62846c413855189306ba27ff6f81d35c6507d
description: The Platform Integration User, sometimes called the System User, is an internal, API-only user that integrates features across Salesforce. This user allows Salesforce applications to securely access data on different properties.
products:
  - Security
release: "264"
---
# Platform Integration User

The Platform Integration User, sometimes called the System User, is an internal, API-only user that integrates features across Salesforce. This user allows Salesforce applications to securely access data on different properties.

Certain features request permission to access your data when you enable them. In some cases, you can view and edit a feature’s permission sets. After you approve access, the feature communicates with different properties behind the scenes via the Platform Integration User.

The Platform Integration User is built into every Salesforce org. You can’t create or manage it. By default, the user has no access to your data. The user can only access data with your explicit approval as part of feature enablement.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/images/icon_note.png)

Note Permission sets and permission set groups used for the Platform Integration User are always session-based.

Some admins notice that the Platform Integration User or System User appears in the Created By, Last Modified By, or Owner fields on certain records or in audit fields in Salesforce. This behavior is a normal and expected part of org maintenance. Many internal applications use the Platform Integration User to run background business processes.

Here are some examples of when the Platform Integration User appears in audit fields.

- A case is created by the Einstein bot
- Einstein writes prediction data to records it’s evaluating
- Data is synchronized using Salesforce Integration Cloud

In some cases, the Platform Integration User appears as a hyperlink. You can access the user’s Chatter profile via the link, but you can’t view the detailed user record. Salesforce users don’t have permission to view or edit the Platform Integration User.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/images/icon_note.png)

Note Because the Platform Integration User is an API-only user, it can’t be used to log in to Salesforce.

Be careful not to confuse this Salesforce created and managed system user with any integration user in your org. An integration user is a unique user created and managed by a Salesforce admin. Integration users are required for authentication and accessing external integrations with a Salesforce org. We recommend that all integration users be assigned the Salesforce Integration user license. This license restricts users dedicated to system-to-system integrations to API-only access.

#### See Also

- [Give Integration Users API Only Access](https://help.salesforce.com/s/articleView?id=platform.integration_user.htm&type=5&language=en_US)
- [Session-Based Permission Sets](https://help.salesforce.com/s/articleView?id=platform.perm_sets_session_use.htm&type=5&language=en_US)
- [Session-Based Permission Set Groups](https://help.salesforce.com/s/articleView?id=platform.perm_set_groups_session_use.htm&type=5&language=en_US)