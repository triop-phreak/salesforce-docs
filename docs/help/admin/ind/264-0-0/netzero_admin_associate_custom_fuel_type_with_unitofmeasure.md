---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 46c8095882aa14a332e113f5070c7eed39acaefe27a0c02800dfb54531decc6e
title: Associate a Custom Fuel Type with a Unit of Measure
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/netzero_admin_associate_custom_fuel_type_with_unitofmeasure.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.netzero_admin_associate_custom_fuel_type_with_unitofmeasure.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5c7f1223e26f7de51f5c0b1e06b88079d12b230638ad08d557fc103fda0a07cc
description: Create a custom mapping between a custom fuel type and its corresponding unit of measure.
products:
  - Net Zero
release: "264"
---
# Associate a Custom Fuel Type with a Unit of Measure

Create a custom mapping between a custom fuel type and its corresponding unit of measure.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d16673e72">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d16673e72 ">To view setup pages:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d16673e72 ">View Setup and Configuration</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d16673e72 ">To view, create, edit, or delete fuel type sustainability unit of
              measure:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d16673e72 ">Manage Fuel Type Sustainability Unit of Measure</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Net Zero, and then select **Fuel Type Sustainability Unit of Measure**.
2. Click **New Fuel Type Sustainability Unit of Measure**.
3. Enter a developer name for the mapping between the fuel type and unit of measure.
    
    It must:
    
    - Contain alphanumeric characters (underscore is allowed)
    - Be unique
    - Begin with a letter
    - Not contain consecutive underscores, spaces, or end with an underscore
4. Select the fuel type that you want to map.
5. Select the unit of measure that you want to map to the fuel type. You can select an existing or custom unit of measure.
6. Save your changes.

To use your new fuel type and unit of measure association, associate it with a unit of measure conversion.