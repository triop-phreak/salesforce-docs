---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6ec6c6df8caeefe528c09a08dc0efd8e7a2540953f9426fe3557214379aab177
title: Define a Unit of Measure for a Product
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_admin_task_uom.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_admin_task_uom.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5853a531b846eabd31569d546082514a6da54223fdf0b23ab44b2e01977c21be
description: Define multiple units of measure, such as a sales unit and a consumer unit, for a product so you can plan a separate promotion for each unit.
products:
  - Consumer Goods
release: "264"
---
# Define a Unit of Measure for a Product

Define multiple units of measure, such as a sales unit and a consumer unit, for a product so you can plan a separate promotion for each unit.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d108274e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d108274e66 ">To define a UoM:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d108274e66 ">CGCloud Business Admin</td>

          </tr>
        </tbody>
      </table>

For example, you can define a sales unit (crates), a consumer unit (bottles), and a volume unit (liters) for the same product.

You can plan and run a separate promotion for each UoM.

1. From the App Launcher, find and select **Products**, and then select a product.
2. From the Units of Measure related list, click **New**.
3. Select a unit type.
4. Enter the order in which the unit appears in the hierarchy and the number of pieces that make one parent unit and the smallest unit in the hierarchy.
5. Indicate whether the UoM is an order unit, consumer unit, price unit, or all three. Also, indicate whether the product can be ordered.
6. Select a rounding rule and whether this UoM is a rounding target.
7. Select the measure type.
8. Save your changes,

To plan a promotion for multiple UoMs, set up KPIs, and then use the Integration APIs to integrate the conversion factors with your processing services.