---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4a6c1d2d22b03b32dd98ca99f6390f9e38ffb150a1aee1dfd648216cc534f98a
title: Calculate Emissions Based On Quantity or Spending
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/netzero_manager_calculate_emissions_based_on_quantity_or_spending.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.netzero_manager_calculate_emissions_based_on_quantity_or_spending.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9caae4454882350022377a6ad73ee5ace12e0d2f82bb831c438596a916d5e81a
description: "Collect and capture product-level emissions factors from suppliers and general industries resources to calculate emissions for Scope 3, Category 1: Purchased Goods and Services based on quantity or spending. Calculating emissions based on quantity improves the accuracy and granularity of the Scope 3 accounting and also provides data for more sustainable sourcing choices."
products:
  - Net Zero
release: "264"
---
# Calculate Emissions Based On Quantity or Spending

Collect and capture product-level emissions factors from suppliers and general industries resources to calculate emissions for Scope 3, Category 1: Purchased Goods and Services based on quantity or spending. Calculating emissions based on quantity improves the accuracy and granularity of the Scope 3 accounting and also provides data for more sustainable sourcing choices.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

When you use the spend-based method to calculate emissions for goods and services, you collect data on the economic value of goods and services purchased and multiply it by the relevant industry average Environmentally-Extended Input-Output (EEIO) emission factors. By using the spend-based method, the emissions calculation considers how much you’ve spent for procurement irrespective of the relative carbon intensity of the supplier from whom the goods and services were procured. For example, a supplier can implement a lower carbon but more costly manufacturing process than their peers, and raise prices accordingly. If the spend-based method is used for calculation, the emissions will be relatively and inaccurately high compared to their peers. Using a supplier-specific product emissions factor will provide more accurate results.

When you use the quantity-based method to calculate emissions for goods and services, you use an emissions factor for each product unit purchased. For example, instead of calculating steel per dollar spent, you can calculate the quantity of steel purchased multiplied by a specific steel emissions factor. You can collect these factors from suppliers or use known generic industry-wide emissions factors. By using the quantity-based method, the emissions calculation considers the supplier’s per-unit emissions for the goods and services procured. For example, a supplier can implement a lower carbon but more costly manufacturing process than their peers, and raise prices accordingly. If the quantity-based method is used for calculation, the emissions will be low compared to their peers. The supplier is potentially more sustainable because of the low emissions per unit quantity that is procured.

- **[Create a Supplier Product Record](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_create_supplier_product_record.htm&release=264.0.0&type=5)**  
    Create a record to track supplier-specific data about a product that is purchased from that supplier.
- **[Sharing Data With Suppliers](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_sharing_data_with_suppliers.htm&release=264.0.0&type=5)**  
    Share supplier product data and product emissions factor data with suppliers in an Experience Cloud site by using sharing sets and a sharing rule category.
- **[Example: Calculate Quantity-Based Emissions](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_calculate_quantity_based_emissions.htm&release=264.0.0&type=5)**  
    Consider calculating emissions based on supplier quantities.