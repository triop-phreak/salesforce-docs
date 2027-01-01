---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e875576af2c6784b0d26d1db07d9e479df80a5a88ef4e4887c1d9e5abac54a59
title: Control Who Sees What on the Relationship Map and in Group Builder (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_who_sees_what.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_who_sees_what.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e94752282f915f18d44a6bbd8ddd35400351024ca7e2e62ec8249acb39cf561f
description: Provide the right level of detail on the Relationship Map and Group Builder based on users’ roles, such as advisor, banker, or teller. Edit Lightning pages to show or hide Related Accounts and Related Contacts.
products:
  - Financial Services
release: "264"
---
# Control Who Sees What on the Relationship Map and in Group Builder (Managed Package)

Provide the right level of detail on the Relationship Map and Group Builder based on users’ roles, such as advisor, banker, or teller. Edit Lightning pages to show or hide Related Accounts and Related Contacts.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/fsc_managedpackage_icon.png) _This is a Financial Services Cloud managed package feature._

1. From Setup, in the Quick Find box, enter App Builder, and then select **Lightning App Builder**.
2. Select **Edit** next to the Lightning page you want to modify, such as the Client Record Page. Or create a page to assign to your users.
3. Select the **Relationships** tab and click **Relationship Map**. Or drag the **Relationship Map** component onto the page.
4. In the right panel, **Show Related Accounts** and **Show Related Contacts** are enabled by default. To hide **Related Accounts** or **Related Contacts**, deselect the appropriate checkbox.
    
    ![relationships display](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/groups_and_households_managed_package/fsc_admin_relationships-1.png)
5. Save your changes.
6. Optional: If you created a page, activate the page to allow your assigned users to see it.

#### See Also

- [_Salesforce Help_: Create Groups and Relationships](https://help.salesforce.com/s/articleView?id=ind.group_membership_create_groups_relationships.htm&language=en_US)