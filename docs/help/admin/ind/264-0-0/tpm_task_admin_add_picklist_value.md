---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4d730a7eca6e10f9ff76192bf499a4fb9f3cb8574c3c02e9dfa41876b76981e7
title: Update Product Levels
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_task_admin_add_picklist_value.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_task_admin_add_picklist_value.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0866cc416f62ef261a2da182b07f5b7718c7accca30e0863284a83fa8747ae86
description: You can change the labels in the product level picklist, which is used when you create or edit a product or product group.
products:
  - Consumer Goods
release: "264"
---
# Update Product Levels

You can change the labels in the product level picklist, which is used when you create or edit a product or product group.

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
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d56983e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d56983e66 ">To add a product level:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d56983e66 ">CGCloud Business Admin</td>

          </tr>
        </tbody>
      </table>

1. From the object management settings for Product2, go to Fields and Relationships.
2. Click **Product Level**.
3. In the Values section, click **New** and enter the values.
    
    You can enter multiple values, each on a separate line.
4. Select the record types for the values.
5. Save your changes.
6. In the Values section, click **Reorder** to change the picklist order if necessary.
7. ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_important.png)
    
    Important Reorder product levels carefully. They must align with the product levels mapping metadata (Product\_Levels\_Mapping\_\_mdt) so that TPM processes can work as intended.
    
    Save your changes.

Additionally, update the labels for related picklists, such as Product Aggregation Levels in the Customer Template object, Available Product Levels in the Customer Business Plan and Promotion Template objects, Displayed Product Levels in the Promotion Template object, and Storage Levels in the KPI Definition object.