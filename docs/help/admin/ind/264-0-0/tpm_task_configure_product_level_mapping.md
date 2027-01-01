---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8384be7e70c7942cfb0ef2681bdbe4a973dd3039c92f430c7cf080b16a08bb66
title: Map the Hierarchy Levels to the Criterion Information Fields
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_task_configure_product_level_mapping.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_task_configure_product_level_mapping.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 862d974d9377f2e1232b1bef6d2b37429e42b64e2bb9c75814b113951bed5e9a
description: Map the hierarchy levels to the criterion fields in the product or product group, or to a custom unmanaged field if additional levels are added. For example, you can insert a new level between Sub-Category and Brand, and store the product value in Criterion_6_Product__c.
products:
  - Consumer Goods
release: "264"
---
# Map the Hierarchy Levels to the Criterion Information Fields

Map the hierarchy levels to the criterion fields in the product or product group, or to a custom unmanaged field if additional levels are added. For example, you can insert a new level between Sub-Category and Brand, and store the product value in Criterion\_6\_Product\_\_c.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d19683e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d19683e66 ">To change the product level order in a hierarchy:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d19683e66 ">CGCloud Business Admin</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Custom Metadata Types, and then select **Custom Metadata Types**.
2. For Product Levels Mapping, click **Manage Records**.
3. Next to the level that you want to change, click **Edit**.
4. In Product SObjectField, enter an object.
5. Enter a name for the level and a value for the hierarchy level.
6. Enter a sales organization.
7. Save your changes.