---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 749ebd6fe82fa3942841406102b1cfa2c27377aba4d3402addd37b31e29981ae
title: "Example: Calculate Quantity-Based Emissions"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/netzero_manager_calculate_quantity_based_emissions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.netzero_manager_calculate_quantity_based_emissions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 55d7908780d64484e144fb7f9690a936ccce0f55a065e69d99f1d049f90a004c
description: Consider calculating emissions based on supplier quantities.
products:
  - Net Zero
release: "264"
---
# Example: Calculate Quantity-Based Emissions

Consider calculating emissions based on supplier quantities.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d22465e72">Permission Set Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Permission Set Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d22465e72 ">To enter and modify data:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d22465e72 ">
              <p>Net Zero Cloud Manager</p>
              <p> OR</p>
              <p style="margin-bottom:0;">Net Zero Cloud Admin</p>
            </td>

          </tr>
        </tbody>
      </table>

1. Decide which purchased goods you’d like to calculate using quantities by performing a materiality assessment. As a wine producer, you look at glass bottles, purchased grapes, and closures.
    
    For example:
    
    - Supplier A makes glass wine bottles from 23% recycled glass at $4000 for 1000 kg.
    - Supplier B makes glass wine bottles from 50% recycled glass, which reduces the energy required but is more expensive to source, so their glass is $6000 for 1000 kg.
2. Create a record for the emissions factors for calculating quantity-based emissions for glass. See [Create a Product Emissions Factor Record](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_create_product_emissions_factor_record.htm&release=264.0.0&type=5 "Create a record for the emissions factors for calculating quantity-based emissions for a product.").
3. Review industry-level emissions factors for glass to use for average-data calculations.
4. Create records to track supplier-specific data about glass that is being purchased from each supplier. See [Create a Supplier Product Record](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_create_supplier_product_record.htm&release=264.0.0&type=5 "Create a record to track supplier-specific data about a product that is purchased from that supplier.").
    
    For example:
    
    - USEEIO emissions factor for glass and glass product manufacturing = 333.2 tCO2e / $1 million USD.
    - Emissions factor for glass industry = 1.25 tCO2e/kg of glass.
    - Emissions factor provided by supplier B for glass (could be based on life cycle assessment (LCA)) = 1.1 kg tCO2e/kg of glass.
5. Enter the final quantities for materials in the relevant procurement items, use the product emissions factor, and select the quantity-based method to calculate emissions.
    
    To compare the methods of calculating emissions, when using the spend-based emissions method for Supplier A versus the quantity-based emissions method for Supplier B, there’s a total difference of 0.15 tCO2e and a lower carbon intensity per dollar by almost 60%.
    
    Groups and sharing rule categories        
    |   | Quantity of Glass (kg) | Cost in USD | EEIO Factor (tCO2e) | GWP from LCA kg tCO2e per kg | Spend-based Emissions (tCO2e) | Quantity-based Emissions (tCO2e) | Quantity Intensity - tCO2e per $ |
    | --- | --- | --- | --- | --- | --- | --- | --- |
    | Supplier A | 1000 | 4000 | 333.2 | 1.25 | 1.3328 | 1.25 | 0.00031 |
    | Supplier B | 1000 | 6000 | 333.2 | 1.1 | 1.9992 | 1.1 | 0.00018 |
    | Difference |   |   |   |   | 0.6664 | 0.15 |   |
6. Decide the emissions calculation method to review the recalculated scope 3 carbon footprint and dashboards.