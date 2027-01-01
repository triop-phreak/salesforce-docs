---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9add4ee0e36d787fd4b25ae341bd0d4dbceff3fd5b1b1a3c2af9014ea6fdbe1c
title: Create a Unit of Measure Conversion for a Custom Fuel Type
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/netzero_admin_create_unitofmeasure_conversion_for_custom_fuel_type.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.netzero_admin_create_unitofmeasure_conversion_for_custom_fuel_type.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1c7ca61fb575d469d462d18b44c1eb2dccbcb13922964da894e0a1b96f5d11ef
description: To calculate emissions for a custom fuel type, create a unit of measure conversion.
products:
  - Net Zero
release: "264"
---
# Create a Unit of Measure Conversion for a Custom Fuel Type

To calculate emissions for a custom fuel type, create a unit of measure conversion.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d19397e72">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d19397e72 ">To view setup pages:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d19397e72 ">View Setup and Configuration</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d19397e72 ">To view, create, edit, or delete sustainability unit of measure
              conversion:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d19397e72 ">Manage Sustainability Unit of Measure Conversion</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Net Zero, and then select **Sustainability Unit of Measure Conversion**.
2. Click **New Sustainability Unit of Measure Conversion**.
3. Enter a developer name for the unit of measure conversion.
    
    It must:
    
    - Contain alphanumeric characters (underscore is allowed)
    - Be unique
    - Begin with a letter
    - Not contain consecutive underscores, spaces, or end with an underscore
4. Select the fuel type.
5. Select the source unit of measure that’s mapped to the fuel type.
6. Select the target unit of measure to convert to.
    - For a stationary asset, the standard unit of measure is kWh or GJ.
    - For a vehicle asset, the standard unit of measure is liters or US gallons.
    - For waste, the standard unit of measure is tonnes.
7. Enter the conversion factor to convert values from one unit of measure to another.
8. Save your changes.

To use the new fuel type and unit of measure, associate it with an emissions factor set item. See [Create an Other Emissions Factor Set Item Record](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_create_other_emissions_factor_set_item.htm&type=5&language=en_US).