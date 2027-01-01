---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 409e73e4da37ea075659d435631587b27800527387b97d1913dca611b82d62ee
title: Configure Custom Payment Agreement Types
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_pnm_configure_customcpa.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_pnm_configure_customcpa.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e65fa9dfac427488f52096ef298bce477824c02537ab7a554321b2b0765872ce
description: Give your contracting specialists additional flexibility by providing other payment types. You can configure custom payment types that meet your organization’s business needs and contract specifications.
products:
  - Health
release: "264"
---
# Configure Custom Payment Agreement Types

Give your contracting specialists additional flexibility by providing other payment types. You can configure custom payment types that meet your organization’s business needs and contract specifications.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud</p>
            </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)

Note Provider Network Management is available in Enterprise and Unlimited editions of Health Cloud provisioned with the Health Cloud Provider Network Management Add-On license.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d146797e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d146797e72 ">To configure custom payment agreement types:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d146797e72 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. From Setup, open the Object Manager and create a custom object for the new payment type.
2. Create custom fields that meet your contracting needs and save your changes.
3. Go to the Contract Payment Agreement object in the Object Manager.
4. Click **Fields & Relationships**, then click **Agreement Type**.
5. Click **New** and enter a custom picklist value that matches the name of the custom object you created earlier.
6. Save your changes.
    
    The configuration is complete and the link between the custom object and picklist value is established.

The custom payment type is now available for selection from the Agreement Type field of the Contract Payment Agreement page. Your contracting specialist can use the payment type to define the payment terms of their contracts.