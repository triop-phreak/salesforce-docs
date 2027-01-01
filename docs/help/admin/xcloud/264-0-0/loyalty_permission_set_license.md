---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e5389da54bebc71512b4935b7fbb79fb054a7dc7582354d29a95c27d4d1f17e7
title: Permission Set License for Loyalty Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/loyalty_permission_set_license.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.loyalty_permission_set_license.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ff882f22aba7676ea45f96606b19aea523eb7d73c3c3bdfab3ecc9a03d9ec3f0
description: Each type of Loyalty Management license provides a specific number of Loyalty Management permission set licenses. When you assign a Loyalty Management permission set to a user, the number of Loyalty Management permission set licenses that are available in your org reduces by one.
products:
  - Loyalty Management
release: "264"
---
# Permission Set License for Loyalty Management

Each type of Loyalty Management license provides a specific number of Loyalty Management permission set licenses. When you assign a Loyalty Management permission set to a user, the number of Loyalty Management permission set licenses that are available in your org reduces by one.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in&nbsp;<strong>Enterprise</strong>,&nbsp;<strong>Performance</strong>, <strong>Developer</strong>, and&nbsp;<strong>Unlimited</strong>&nbsp;Editions that have Loyalty Management enabled.</td></tr></tbody></table>

## Permission Set Licenses Provided by License Type

Here are the details of Loyalty Management permission set licenses that each Loyalty Management license provides.

 
| License Name | Count of Permission Set Licenses |
| --- | --- |
| Loyalty Management - Starter | 15 |
| Loyalty Management - Growth | 30 |
| Loyalty Management - Advanced | 50 |

To view the total number of Loyalty Management permission set licenses that are available in your org, in Setup, go to Company Information. When you assign a Loyalty Management permission set to a user, the count of Loyalty Management permission set licenses remaining in the org decreases by one.

If you need more permission set licenses in addition to the ones that the Loyalty Management license enabled in your org provides, contact your Salesforce representative.

## Considerations for Managing Loyalty Management Permission Sets

You can’t mute Account and Contact object permissions in a Permission Set Group if the group includes a prebuilt Loyalty Management permission set. To enable muting, clone the prebuilt permission set and add the clone to your group instead.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/images/icon_note.png)

Note If you have access to [Loyalty Service Excellence](https://help.salesforce.com/s/articleView?id=xcloud.loyalty_service_excellence.htm&release=264.0.0&type=5 "Use the Identity Verification flows and the service console for Loyalty Program Members so that your customer service representatives (CSRs) can engage loyalty program members better. CSRs can use Identity Verification flows to verify the identity of your loyalty program members or their authorized member representatives. Then, CSRs can use the service console to resolve issues, clarify questions, manage requests, and more of loyalty program members or authorized member representatives."), mute the Actionable List Member object permissions before you mute Account and Contact permissions.

#### See Also

- [_Salesforce Help_: Permission Set Licenses](https://help.salesforce.com/s/articleView?id=platform.users_permissionset_licenses_overview.htm&language=en_US)
- [_Salesforce Help_: Permission Set](https://help.salesforce.com/s/articleView?id=platform.perm_sets_overview.htm&type=5&language=en_US)