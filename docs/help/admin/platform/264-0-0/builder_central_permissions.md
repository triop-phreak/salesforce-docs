---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 23239f46b4d11bf0e27992f3f8c4269d56038d950f974a23eb039cc40e58dc06
title: Builder Central Permissions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/builder_central_permissions.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.builder_central_permissions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: eede7509c4cd6f3749c00583dd45c5dd019771b160a6e182b86189b58006fdfc
description: Some apps require additional access, such as a license or an add-on, beyond the base access that turns on Builder Central and lets a user build. Requirements depend on what your app includes, such as generative AI features or an agent.
products:
  - Platform
release: "264"
---
# Builder Central Permissions

Some apps require additional access, such as a license or an add-on, beyond the base access that turns on Builder Central and lets a user build. Requirements depend on what your app includes, such as generative AI features or an agent.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, <strong>Developer</strong>, and <strong>Partner Developer</strong> Editions</td></tr></tbody></table>

To enable Builder Central and give each builder access, see [Set Up Builder Central](https://help.salesforce.com/s/articleView?id=platform.builder_central_set_up.htm&release=264.0.0&type=5 "Turn on Builder Central and give each admin and builder access, so your team can start building apps, agents, Lightning apps, Lightning web components, and flows by describing what they want. If you used the Beta version of Builder Central, turn it on again for the General Availability release."). That base access, Customize Application to enable and Access Builder Central to build, covers a general build. The requirements in this topic are additional and apply based on the type of app you build.

  
| Capability | Requirement | Notes |
| --- | --- | --- |
| Agents | Agentforce and Data 360 | Required for any app that includes an agent. Your org needs Agentforce, through Foundations or Agentforce 1 with Einstein and then Agentforce turned on in Setup, and Salesforce Data 360 enabled. Neither is required to use Builder Central or to build an app that doesn't include an agent. |
| Other generative AI features | Einstein add-on | Non-agent generative AI, such as prompt templates, is entitled separately from Agentforce through an Einstein add-on, for example Einstein for Service, Sales, or Platform. |

When you build an app, Builder Central creates and assigns the permission sets that the app needs. This is separate from the Access Builder Central permission that an admin assigns to give users access to Builder Central itself. After you finish building an app, verify that each user has the access that their role requires.