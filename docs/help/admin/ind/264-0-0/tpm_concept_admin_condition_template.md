---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 78a1cfdd6d602ac34614a230eef94ed380b9d66608c34ee04109011435c989a3
title: Condition Templates
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_concept_admin_condition_template.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_concept_admin_condition_template.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b9a391e3382ab0418a3c309d60f294f16d0b6f2296e314bb8f1cbb102123f9ca
description: Use condition templates to define customer conditions, product conditions, or customer-specific product conditions. The conditions can be saved for various combinations of products, customers, measure codes, and time frames.
products:
  - Consumer Goods
release: "264"
---
# Condition Templates

Use condition templates to define customer conditions, product conditions, or customer-specific product conditions. The conditions can be saved for various combinations of products, customers, measure codes, and time frames.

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

You can configure whether to search for conditions across the product hierarchy if no conditions exist at the product level. To enable condition search at the product hierarchy level, select Data Source Consider Product Hierarchy when defining a Read KPI. The condition that’s identified first, starting from the lowest level in a hierarchy, is considered for calculations.

Here are the meta types for condition templates.

- Price
- Discount
- Factor

Learn more about working with condition templates in these topics:

- **[Create Condition Templates](https://help.salesforce.com/s/articleView?id=ind.tpm_task_admin_create_condition_template.htm&release=264.0.0&type=5)**  
    Create condition templates that define the behavior of conditions with reference to customers, products, or both. Depending on the reference, you can create customer conditions, product conditions, or customer-specific product conditions.
- **[Add Product Conditions](https://help.salesforce.com/s/articleView?id=ind.tpm_task_admin_add_product_condition.htm&release=264.0.0&type=5)**  
    Add a product condition from a condition template to set a product's price type, price list, and value for order value calculations, with a defined validity period.
- **[Condition Search on Customer and Product Hierarchies](https://help.salesforce.com/s/articleView?id=ind.tpm_concept_condition_search.htm&release=264.0.0&type=5)**  
    Conditions represent information that you maintain for the price of products or discounts offered to customers.