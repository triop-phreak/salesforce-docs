---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7145b62be739e95dc638a3dd21b98014a3cef51a0ff9a6bf109f1ab9b3b2efda
title: Add Usage Types to the RTR Report Configuration
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_add_usage_types.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_add_usage_types.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8fbdb8c9f0c2a041142ffa317cbf92d008ba946c20df47b9f7f71d51f42eb7c3
description: Add usage types to the picklist values of the RTR Report Configuration object.
products:
  - Consumer Goods
release: "264"
---
# Add Usage Types to the RTR Report Configuration

Add usage types to the picklist values of the RTR Report Configuration object.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, <strong>Einstein 1</strong>, and <strong>Agentforce 1</strong> Editions with Consumer Goods Cloud Trade Promotion Management and Data 360</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d99267e74">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d99267e74 ">To add picklist values to an RTR Report Configuration object</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d99267e74 ">CGCloud Business Admin</td>

          </tr>
        </tbody>
      </table>

1. From Setup, go to Object Manager, and then find and select **RTR Report Configuration**.
2. Click **Fields & Relationships**, and then click **Usage**.
3. In the Values grid, add the **datacloudpromotionmeasuresmeta** and **datacloudaccountplanmeasuresmeta** values to the picklist on separate lines.
4. To update the fields of the values that you added with meaningful labels such as **Data 360 Promotion Measures Export** and **Data 360 Account Measures Export**, click **Edit**.
5. Save your changes.