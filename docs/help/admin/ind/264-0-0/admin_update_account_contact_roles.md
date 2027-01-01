---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a32e909978d17ff3e369d4ce1ef8b9b0b358a8adeeebc9bc83ed9fbd90278216
title: Update Roles for Account Contact Relationships
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_update_account_contact_roles.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_update_account_contact_roles.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fc725c033258ed1593a58a26ab644309c17d9fad6e78e4c10a8eea06f0814dd3
description: You can create more roles to represent the types of people or companies that care coordinators add to the Household tab.
products:
  - Health
release: "264"
---
# Update Roles for Account Contact Relationships

You can create more roles to represent the types of people or companies that care coordinators add to the Household tab.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health
                Cloud</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From the object management settings for Account Contact Relationships, select **Fields & Relationships**.
2. Select **Roles**.
3. Add or remove roles as needed.
4. Save your changes.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)
    
    Note The Use Standard Trigger metadata type for Account-Contact Relationship Triggers can speed up relationship calculations for Accounts and Contacts. To see these fields update faster, go to the Custom Metadata Types page in Setup, and click **Manage Records** next to **Use Standard Trigger**. Then click **Edit** next to **Account Contact Relationship Trigger**. On the Use Standard Trigger (Managed) page, turn on the **Active** checkbox, and save your changes.