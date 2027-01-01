---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7e45f8e33c0da14628f9b9dd503cfd2a98f3a354997c83b1546e77b8a5166c5d
title: Add a Unit of Measure for a Product (Enhanced Model)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_task_admin_add_uom.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_task_admin_add_uom.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b81aaaf7731ebf2340cbd79169965abd4ecf83b22d255ea1b2594da8c2b6ba00
description: You can define multiple units of measure (UoMs) for each product. Use UoMs to efficiently manage orders for a product and its distribution.
products:
  - Consumer Goods
release: "264"
---
# Add a Unit of Measure for a Product (Enhanced Model)

You can define multiple units of measure (UoMs) for each product. Use UoMs to efficiently manage orders for a product and its distribution.

### Required Editions

For order taking, add a UoM of the product as a consumer unit by selecting the unit type as Consumer Unit. Additionally, mark another UoM as an order unit and price unit by selecting the Is Order Unit and Is Price Unit checkboxes.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d87509e49">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d87509e49 ">To create a UoM:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d87509e49 ">
              <p>CGCloud Sales User</p>
              <p style="margin-bottom:0;">OR</p>
              <p style="margin-bottom:0;">CGCloud Retail Sales User AND CGCloud Retail User</p>
            </td>
          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_admin-264-0-0-production-enus/d2d6585b-a6be-4e90-b3bc-25cae53ca5a6/images/icon_note.png)

Note Only the products with default UoM—Is Order Unit and Order Ability set to True—are prepopulated in the disposal list in the order items screen. When more than one UoM is marked as default, the UoM is selected based on the sort order assigned.

Add logistical units for a product to:

- Define a hierarchy of logistical units.
- Specify packaging and containment of logistical units in parent units.
- Define attributes for independent logistical units, for example, specify whether a logistical unit is a default order unit of a product.
- Specify the weight and volume of a product as per predefined units.

1. From the App Launcher, find and select **Products**.
2. Select a product.
3. On the Units of Measure related tab, click **New**.
4. Provide these details:
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d87509e119">Field</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d87509e122">Description</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d87509e119 d87509e122 ">Identification</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d87509e119 ">Unit Type</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d87509e122 ">
                  <p>UoM of a product. The options are:</p>
                  <ul>
                    <li>Consumer Unit</li>
                    <li>Sales Unit</li>
                    <li>Layer</li>
                    <li>Pallet</li>
                    <li>All</li>
                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d87509e119 ">Sort</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d87509e122 ">Order of a unit in the hierarchy.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d87509e119 ">Pieces per Parent Unit</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d87509e122 ">Number of pieces of the unit that makes one parent unit.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d87509e119 ">Pieces per Smallest Unit</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d87509e122 ">Number of pieces of the smallest unit in the hierarchy that makes one unit.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d87509e119 ">GTIN</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d87509e122 ">Global Trade Item Number of the product. This information is interfaced from an ERP
                  system.</td>

              </tr>
              <tr class="">
                <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d87509e119 d87509e122 ">Configuration</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d87509e119 ">Is Order Unit</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d87509e122 ">
                  <p>Indicates whether a UoM is the default order unit of the product.</p>
                  <p style="margin-bottom:0;">Products with the default UoM are prepopulated in the disposable list in new
                    orders.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d87509e119 ">Is Consumer Unit</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d87509e122 ">Indicates whether a UoM is the consumer unit of the product.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d87509e119 ">Rounding Rule</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d87509e122 ">
                  <p>Specifies the rules for rounding of quantities entered while placing an order. You
                    can round off only to the UoM marked as rounding targets. The options are: </p>
                  <ul>
                    <li>Never: The ordered quantity isn’t rounded.</li>
                    <li>Up: The ordered quantity is rounded to a full value of the next higher rounding
                      target.</li>
                    <li>Down: The ordered quantity is rounded to a full value of the next lower rounding
                      target.</li>
                    <li>Nearest: The ordered quantity is rounded to a full value of the nearest rounding
                      target.</li>
                    <li>User Exit: Suggest: The ordered quantity is rounded off per project
                      customization.</li>
                  </ul>
                  <p style="margin-bottom:0;">The unit of measure with the highest sort number must have the rounding rule
                    Never.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d87509e119 ">Order Ability</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d87509e122 ">
                  <p>Indicates whether a UoM is available for placing orders.</p>
                  <p style="margin-bottom:0;">Select
                    <strong class="uicontrol">Yes</strong> for products to be considered for prepopulation in the order
                    items screen.
                  </p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d87509e119 ">Is Price Unit</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d87509e122 ">
                  <p>Indicates whether a UoM is the default unit for pricing. </p>
                  <p style="margin-bottom:0;">For prepopulation, on
                    the order items screen, select Yes.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d87509e119 ">Rounding Target</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d87509e122 ">Indicates whether a UoM can be used for rounding order quantities entered using
                  smaller UoM.</td>

              </tr>
              <tr class="">
                <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d87509e119 d87509e122 ">Pricing Relevant Size</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d87509e119 ">Weight</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d87509e122 ">Specifies the weight of a product in tons, kilograms, pounds, and ounces.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d87509e119 ">Volume</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d87509e122 ">Specifies the volume of a product in liters, gallons, and cubic meters.</td>

              </tr>
            </tbody>
          </table>
5. Save your changes.