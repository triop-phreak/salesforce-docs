---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5018acff3fd87a45260feb60fbceb4282bc6e547746b739c9bca75593c6784c9
title: Create a Unit of Measure
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/product_catalog_create_a_unit_of_measure.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.product_catalog_create_a_unit_of_measure.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d45b092602a6476d2df448d34690ef02af5e3359779cfa113b8d5703afd596bb
description: Capture accurate product quantities by defining the number of decimal places the product supports, with specific rounding methodologies.
products:
  - Revenue Cloud
release: "264"
---
# Create a Unit of Measure

Capture accurate product quantities by defining the number of decimal places the product supports, with specific rounding methodologies.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d234121e40">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d234121e40 ">To create a Unit of Measure:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d234121e40 "> DecimalQuantityDesigntime</td>

          </tr>
        </tbody>
      </table>

For billing purposes, the system converts all units of measure in the unit of measure class to the default unit of measure. The conversion factor equates one unit of measure to another and helps with conversion. For example, for the Weight unit of measure class, the default unit of measure is pounds (lbs). Then, all units of measure records with the Weight unit of measure class are converted to equate 1 unit to 1 pound. If the unit of measure is kilogram, the conversion factor is 2.2 as 1 pound consists ‌of 2.2 kilograms.

1. From the App launcher, find and select **Units of Measure**.
2. Click **New**.
3. In the Unit of Measure field, find and select **New Unit of Measure**.
4. Enter a name for the unit of measure.
    
    It's recommended to assign meaningful names as they'll be displayed to users.
5. Enter a unit code and type.
    
    Here are some sample unit code and type values that you can enter.
    
    | Sample Unit Code | Sample Type |
    | --- | --- |
    | Length | meters, feet, inches, and centimeters |
    | Weight | kilograms, pounds, and ounces |
    | Volume | liters, gallons, and cubic meters |
    | Time | seconds, minutes, and hours, days |
    | Digital | bytes, kilobytes, and megabytes |
6. Enter the scale.
    
    The scale specifies the number of decimal places.
7. Select a rounding method.
    
    Available rounding methods are Up, Down, and Nearest.
8. Save your changes.