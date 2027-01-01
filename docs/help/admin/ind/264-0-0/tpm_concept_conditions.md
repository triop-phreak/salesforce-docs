---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 47b7ca168545af8abfc576f52f87b91103616f68785c64454606a373aa310341
title: Conditions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_concept_conditions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_concept_conditions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4fb2e302b8410a39969b3d70c169cc8e52a344748b4c94c47cee9d376380d26f
description: Conditions store details about the price of products.
products:
  - Consumer Goods
release: "264"
---
# Conditions

Conditions store details about the price of products.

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
    </table>

Here are some examples of conditions:

- Retailer, Distributor, or Wholesaler Price
- Consumer Price
- Discounts, such as percentage, lump sum, or header discounts that are offered to customers
- Special prices intended for specific customers

Generally, conditions are interfaced to Processing Services and configured as Read KPI definitions. The condition values are used in promotion and account plan calculations. You can import customer-specific, product-specific, or customer-product-specific conditions from ERP systems.

- **[Product Hierarchy Conditions](https://help.salesforce.com/s/articleView?id=ind.tpm_concept_condition_search_in_product_hierarchy.htm&release=264.0.0&type=5)**  
    When a condition isn't defined at the product level, the KPI definition can look up values at higher levels of the product hierarchy, saving setup time and letting you set a flexible reference date.
- **[Tactic Product Conditions](https://help.salesforce.com/s/articleView?id=ind.tpm_concept_tactic_product_conditions.htm&release=264.0.0&type=5)**  
    Tactic product conditions capture KPI values for a tactic's products at the configured level, and can be created automatically by a nightly batch based on your condition settings.
- **[Rate-Based Funding Conditions](https://help.salesforce.com/s/articleView?id=ind.tpm_concept_creating_rate_based_funding_conditions.htm&release=264.0.0&type=5)**  
    Rate-based funding (RBF) conditions can be created for promotion and account plan calculations. See the steps to create rate-based funding conditions.