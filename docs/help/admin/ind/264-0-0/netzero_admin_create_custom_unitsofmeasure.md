---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 153a0ea78fb08c3b57e971555d7e60f6dcd5f7f6d56efe4617b93ae12a31faac
title: Create Custom Units of Measure
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/netzero_admin_create_custom_unitsofmeasure.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.netzero_admin_create_custom_unitsofmeasure.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b058ed72f926d0a0ed381548e07e0f2c073e372cd12e780bee013f672a6bfc4a
description: Create custom units of measure (UOM) values that are required for your business to supplement the provided units of measure.
products:
  - Net Zero
release: "264"
---
# Create Custom Units of Measure

Create custom units of measure (UOM) values that are required for your business to supplement the provided units of measure.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d16806e72">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d16806e72 ">To view setup pages:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d16806e72 ">View Setup and Configuration</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d16806e72 ">To view, create, edit, or delete sustainability unit of measure:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d16806e72 ">Manage Sustainability Unit of Measure</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Net Zero, and then select **Sustainability Unit of Measure**.
2. Click **New Sustainability Unit of Measure**.
3. Enter the custom unit of measure and the developer name.
4. Enter a description.
5. Select the type of unit of measure, which determines whether the unit is for volume, weight, or product.
6. Select where the unit of measure is applicable.
    
    Custom units of measure are supported for stationary assets, vehicle assets, and waste.
7. Save your changes.

To use the new unit of measure, associate it with a fuel type.