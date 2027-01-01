---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b10b4940b7892397d8ae3e38689982397b7f882a29637256768f8dfb2dcbae19
title: Update Sharing Settings
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_task_update_sharing_settings.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_task_update_sharing_settings.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7e0885100a9f1b753c915aff14c88f961a2893475b19e6f9431b40296c4d644e
description: Update the sharing settings to enhance security and grant object access only to relevant users.
products:
  - Consumer Goods
release: "264"
---
# Update Sharing Settings

Update the sharing settings to enhance security and grant object access only to relevant users.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions where Consumer Goods
                Cloud is enabled</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Sharing Settings, and then select **Sharing Settings**.
2. In the Organization-Wide Defaults section, click **Edit**.
3. Select the default internal access level for these objects:
    
    | Objects | Default Internal Access Level |
    | --- | --- |
    | Account and Contract | Private |
    | Asset | Private |
    | Contact | Controlled by Parent |
4. For the Asset object, select **Private** as the default external access level.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_note.png)
    
    Note The default external access level must be more restrictive than or equal to the default internal access level.
5. Save your settings.