---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c1d1a4549414bea469941e01c2518dc264e98bdab51368592a90cf735febf9ea
title: Grant or Revoke Account Login Access in Salesforce Spiff
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/spiff_personal_login.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.spiff_personal_login.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 90b2d5d0829618c28bff5a5d1fe1b5e1860394e791cdb746b804d56e20763321
description: Salesforce Support or Professional Services teams sometimes need access to your Salesforce Spiff environment. To protect your data, these users can access your Spiff environment only when a consenting user in your organization grants permission, and they can access only the same data that the consenting user can access. For example, a rep can't grant admin permissions to a Support user. This permission is valid for only a specific period of time. This setting is available to all user roles.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# Grant or Revoke Account Login Access in Salesforce Spiff

Salesforce Support or Professional Services teams sometimes need access to your Salesforce Spiff environment. To protect your data, these users can access your Spiff environment only when a consenting user in your organization grants permission, and they can access only the same data that the consenting user can access. For example, a rep can't grant admin permissions to a Support user. This permission is valid for only a specific period of time. This setting is available to all user roles.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for an additional cost in: <strong>Professional</strong> Edition with Web Services API Enabled</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_performance_management-264-0-0-production-enus/053220ce-17b4-4fe0-a7c3-b8dcfb15df84/images/icon_note.png)

Note The System Activity Log tracks key events related to logging in to the system as a consenting user, including when the login started, when access was granted, and whether access was revoked.

1. Click the avatar or initials icon in the top-right corner, and select **Grant Account Login Access**.
2. To grant access, select **1 Month**.
    
    You can't change login access permission after you save.
3. To revoke an active login access grant, select **No Access**.
4. Save your changes.

#### See Also

- [System Activity Log in Salesforce Spiff](https://help.salesforce.com/s/articleView?id=sales.spiff_log.htm&release=264.0.0&type=5 "Find version history for all your Salesforce Spiff payout rules, data filters, and variables and an audit trail for login attempts, team and user changes, plan and quota assignments, approvals, and adjustments.")