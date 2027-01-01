---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c3c24a0900403ee6440ce0a1568a2fe06fc6dd8c46359b3196e54249b32132db
title: Set Up Units of Measure for Automotive Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_units_of_measure.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_units_of_measure.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9741d11955845f1cb1ae0869d64d3413a7c3ff0e7b775568fd8aa0c73f77ca20
description: Configure units of measure to specify the predefined unit for quantity, distance, or weight specifications.
products:
  - Automotive
release: "264"
---
# Set Up Units of Measure for Automotive Cloud

Configure units of measure to specify the predefined unit for quantity, distance, or weight specifications.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d119017e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d119017e66 ">To create units of measure:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d119017e66 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

In Automotive Cloud, help users define the odometer reading for vehicles with distance-based units of measure. You can also set up quantity-based units of measure that help users define product quantity.

1. From Setup, go to Object Manager.
2. Search for and select **Unit of Measure**.
3. Click **Fields and Relationships**.
4. Click **Type** and click **New** in the Type Picklist Values section.
5. Add picklist values in the text box and click **Save**.
    
    Examples include Kilometers, and Miles for Odometer Reading Unit of Measure. Or, Pack, and Each for Product Quantity Unit of Measure.
6. From the App Launcher, find and select **Units of Measure**.
7. Click **New**.
8. Enter a name.
9. Enter a unit code to uniquely identify the measure.
10. Select the **Type**.
11. Save your changes.
    
    ![Picklist values for unit of measure.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-automotive-264-0-0-production-enus/8ec87d88-9ad4-4c7b-b774-b3273d92ec5f/automotive/images/auto_setup_unit_of_measure.png)