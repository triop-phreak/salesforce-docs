---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0a51f0e5df20138e260f86bc59da70caf273e228701eba8e733295e796357feb
title: Share Accounts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/account_sharing.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.account_sharing.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a833cfa9adb1a6372190f9afe0b4f67be5072275093f2d676ec47089f235d9ef
description: Your administrator defines your organization's sharing model and your organization's default account access levels for territories. However, you can extend sharing privileges for your own data on an account-by-account basis.
products:
  - Sales Cloud
release: "264"
---
# Share Accounts

Your administrator defines your organization's sharing model and your organization's default account access levels for territories. However, you can extend sharing privileges for your own data on an account-by-account basis.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Business accounts available in: <strong>All</strong> Editions except
                <strong>Database.com</strong>
              </p>
              <p style="margin-bottom:0;">Person accounts available in <strong>Enterprise</strong>,
                <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions
              </p>
            </td>

          </tr>
        </tbody>
      </table>

1. Click **Sharing** on the account detail page.
2. To share the account with users, groups, roles, or territories, click **Add**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_core-264-0-0-production-enus/a50f7a8d-b223-403e-acfd-ae15e38cbd78/images/icon_note.png)
    
    Note
    
    - You can’t restrict access beyond your organization’s default access levels. When you share an account, Salesforce prompts you to share any related contacts, opportunities, and cases that you have access to. Users must have at least “Read” permission to access the shared records.
    - If you’re using Enterprise Territory Management, you can select **Territories** or **Territories and Subordinates** when sharing an account.

#### See Also

- [Considerations for Using Account Teams](https://help.salesforce.com/s/articleView?id=sales.accountteam_def.htm&release=264.0.0&type=5 "Review considerations for working with account teams. Learn about account team members and access levels and what happens to team members when an account owner changes.")