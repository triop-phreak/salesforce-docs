---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 16e5f3963b038b61faf6104d0c4c4a572d064e400adc81cb1aa67580e8b65d2b
title: Create Assets
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/assets_create.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.assets_create.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f2bd0e8e45384a2ded2af9d8e7fd64898e743f693eae533a7c7fc49624edf861
description: Create assets to track products purchased by your customers.
products:
  - Field Service
release: "264"
---
# Create Assets

Create assets to track products purchased by your customers.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">The Field Service and Operations core features, managed package, and mobile app are available in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d180482e68">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d180482e68 ">To create assets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d180482e68 ">Create on assets</td>

          </tr>
        </tbody>
      </table>

1. Click **New** on the Assets home page or on the Assets related list on a record.
2. Select a product.
3. Enter a name for the asset.
    
    If you’re using Salesforce Classic, you can opt to leave this field blank. When you save the asset, the Asset Name field auto-populates to reflect the product name.
4. Select an account, contact, or both to indicate who has purchased the asset (required). 
    
    - You can enter person accounts in either the Account or Contact fields of an asset. The Assets related list on a person account includes all assets related to the person account, including those where the person account is in the Contact field.
    - If you enter an account and a contact that aren’t related, the contact’s account won’t list the asset in its Assets related list.
5. Optionally, select a parent asset. Creating hierarchical relationships between assets lets you link work order line items to child assets and represent complex products.
6. If the asset is a competitor’s product, select **Competitor Asset**. If it is produced or used internally, select **Internal Asset**.
7. Fill out the remaining [fields](https://help.salesforce.com/s/articleView?id=service.assets_fields.htm&release=264.0.0&type=5 "Assets and asset relationships have the following fields. Depending on your page layout and field security settings, some fields may not be visible or editable.") according to your needs.
8. Save your changes.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_note.png)

Note If you have read-only access to an asset field and you clone an asset, that field is blank on the cloned asset.

- **[Asset Fields](https://help.salesforce.com/s/articleView?id=service.assets_fields.htm&release=264.0.0&type=5)**  
    Assets and asset relationships have the following fields. Depending on your page layout and field security settings, some fields may not be visible or editable.