---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7880d5556bd9f8e8adb1a8388ba30268b2659d04c9685ed56717b46af54b3ff0
title: Salesforce Spiff Release Notes for October 29, 2025
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/rn_spiff_2025_oct_29.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.rn_spiff_2025_oct_29.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b2ed48a070e2543298cd08d799758d0c66960431f64158fb62ecb69f23ded9c5
description: Expand the customization, precision, and sophistication of your incentive compensation management plans with Salesforce Spiff. Create custom roles with the specific combination of permissions you want users to have.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# Salesforce Spiff Release Notes for October 29, 2025

Expand the customization, precision, and sophistication of your incentive compensation management plans with Salesforce Spiff. Create custom roles with the specific combination of permissions you want users to have.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for an additional cost in: <strong>Professional</strong> Edition with Web Services API Enabled</td></tr></tbody></table>

## Fine-tune Access Control for Incentive Compensation Functionality with Custom Roles

Implement a more trusted, efficient environment for managing your company’s unique incentive compensation resources. Instead of trying to fit your users into default Salesforce Spiff roles, create custom roles where you can give access to only the specific functionality that different groups of users need to be successful. Get started quickly by selecting an existing role that you want to use as a starting point.

**How:** From the Admin menu, select **Role Management**, where you can duplicate an existing role. Find a role in the list, click the three dots menu, and select **Duplicate** (1). Or, click **New Role** (2) and select an existing role that you want to duplicate.

![The Role Management page, showing the options to duplicate a role](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_performance_management-264-0-0-production-enus/053220ce-17b4-4fe0-a7c3-b8dcfb15df84/sales_performance_management/images/spiff/spiff_user_role_custom.png)

Custom roles have these limitations.

- After you create a custom role, it can take up to two minutes before the new role can be assigned to a user. After you edit a custom role that’s assigned to a user, it can take up to two minutes before the user’s account reflects the changed permissions.
- When you import user records or sync user records with a connector, you can’t specify a custom role. You can only assign custom roles to individual users that have been created in Spiff.
- You can’t delete a custom role.

See:

- [User Roles and Permissions in Salesforce Spiff](https://help.salesforce.com/s/articleView?id=sales.spiff_users_roles_and_permissions.htm&release=264.0.0&type=5 "Give users the appropriate level of access so they can be successful in Salesforce Spiff, and enforce the principle of least privilege. Assign a default role to each user, or create custom roles with access to specific Spiff functionality.")
- [Create a Custom Role in Salesforce Spiff](https://help.salesforce.com/s/articleView?id=sales.spiff_users_roles_custom.htm&release=264.0.0&type=5 "Fine-tune access for incentive compensation plans and give stakeholders control of specific Salesforce Spiff functionality. If a default Spiff role doesn’t provide the appropriate permissions for a user, create a custom role using a default role as a starting point.")