---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2dfecb7959a8c5ca5d94193b5d82533f5b69ed7a8daf28e21ce5ca7ddd4a31f1
title: Create a Scope 3 Procurement Item Record
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/netzero_manager_create_scope3_procurement_item.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.netzero_manager_create_scope3_procurement_item.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 40b11d405f7523ad8c19ed6c599622c0e0375704633a0a15bc149e3d6e04a5e8
description: Create a record for the procurement (corporate spending) entry records. Procurement is considered as the amount that the organization spends on goods and services.
products:
  - Net Zero
release: "264"
---
# Create a Scope 3 Procurement Item Record

Create a record for the procurement (corporate spending) entry records. Procurement is considered as the amount that the organization spends on goods and services.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d23662e72">Permission Set Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Permission Set Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d23662e72 ">To enter and modify data:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d23662e72 ">
              <p>Net Zero Cloud Manager</p>
              <p> OR</p>
              <p style="margin-bottom:0;">Net Zero Cloud Admin</p>
            </td>

          </tr>
        </tbody>
      </table>

These fields are calculated based on the input values and the emissions factors:

- Calculated Scope 3 Emissions (tCO2e)
- Scope 3 Emissions (tCO2e)
- Total Scope 3 Emissions per Million Spent (tCO2e)
- Scope 3 Emissions Uncategorized (tCO2e)
- Scope 3 Quantity-Based Emissions (tCO2e)
- Scope 3 Spend-Based Emissions (tCO2e)

For more information about calculations that are used to generate these values, see [Net Zero Cloud Calculations](https://developer.salesforce.com/docs/atlas.en-us.netzero_cloud_dev_guide.meta/netzero_cloud_dev_guide/netzero_cloud_calculations.htm).

To create a scope 3 procurement item record:

1. From Scope 3 Procurement Items, click **New**.
2. Enter a record name.
3. Select a value for Procurement Summary.
4. Enter the spending category.
5. Select the type of calculation used for calculating the scope 3 emissions.
6. Select the product that's being purchased in this procurement item.
7. Select the product emissions factor that's used to calculate the quantity-based emissions for this procurement item. See [Create a Product Emissions Factor Record](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_create_product_emissions_factor_record.htm&release=264.0.0&type=5 "Create a record for the emissions factors for calculating quantity-based emissions for a product.").
8. If the type of calculation used for calculating the scope 3 emissions is Quantity-Based Emissions:
    1. Enter the quantity of the items that are purchased in this procurement item.
    2. Select the unit of measure for the items that are purchased in this procurement item.
9. If the type of calculation used for calculating the scope 3 emissions is Spend-Based Emissions, enter the amount spent for this procurement item in the currency selected for the parent procurement summary record.
10. Enter information for any optional fields.
11. Save your changes.