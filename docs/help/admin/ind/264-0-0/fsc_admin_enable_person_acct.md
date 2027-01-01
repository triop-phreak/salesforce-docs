---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d49d0305ac86f1a5d47c79f2f7e8f730a5f7615f5ad846576e0feb5aeb5713e0
title: Enable and Configure Person Accounts in Financial Services Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_enable_person_acct.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_enable_person_acct.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9e7dd5d90e0690aaacbccf1f63be05093fcb93cb16ea08b440eddaf7821d788b
description: Complete these steps to enable and configure person accounts for your org.
products:
  - Financial Services
release: "264"
---
# Enable and Configure Person Accounts in Financial Services Cloud

Complete these steps to enable and configure person accounts for your org.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d39559e71">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d39559e71 ">To enable person accounts:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d39559e71 ">
              <p>Customize Application</p>
              <p>AND</p>
              <p style="margin-bottom:0;">View All Profiles</p>
            </td>

          </tr>
        </tbody>
      </table>

1. [Enable Person Accounts](https://help.salesforce.com/s/articleView?id=sales.account_person_enable.htm&type=5&language=en_US).
2. From **Setup**, in the Quick Find box, enter Custom Settings, then select **Custom Settings**.
3. In the list of custom settings, click **Manage** next to the **Use Person Account** custom settings.
4. Click **Edit** next to **Use Person Account**. If no record exists, create one and label it Use Person Account.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)
    
    Note The label must be Use Person Account (singular), not Use Person Accounts (plural).
5. Click **Enable** and then click **Save**.
6. After Person Accounts are enabled, remove all Individual record type assignments from all profiles and enable person account record types for relevant profiles.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)

Note Don’t deactivate the Individual record type for Account or Contact.

#### See Also

- [Person Accounts](https://help.salesforce.com/articleView?id=account_person.htm&type=0&language=en_US)
- [Considerations for Using Person Accounts](https://help.salesforce.com/articleView?id=account_person_behavior.htm&type=0&language=en_US)
- [Person Accounts Implementation Guide](https://resources.docs.salesforce.com/latest/latest/en-us/sfdc/pdf/impl_person_accounts.pdf)