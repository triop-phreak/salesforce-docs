---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8cce8e1989f4d27f8bd6a0f6469bc59675982cc8c6c06fc112ce00241f399761
title: Create Boost and Bury Rules
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/comm_create_merchandising_rules.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.comm_create_merchandising_rules.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0918b275fcbea54091a1afa7123e9189a0520feb385f1566eca616a12eff0fac
description: A strategic management of product listings in B2B makes sure that shoppers see the most relevant products first. Use boost and bury rules to align your search results and category pages with your business goals, like stock management, new product promotions, or selling high-value products. Select specific products manually or define attribute-based conditions to apply rules to matching products dynamically.
products:
  - Commerce
  - B2B Commerce
release: "264"
---
# Create Boost and Bury Rules

A strategic management of product listings in B2B makes sure that shoppers see the most relevant products first. Use boost and bury rules to align your search results and category pages with your business goals, like stock management, new product promotions, or selling high-value products. Select specific products manually or define attribute-based conditions to apply rules to matching products dynamically.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.comm_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

While creating a boost and bury rule, keep these considerations in mind.

- After you create or edit a rule, run a full update of the commerce search index so that the rule takes effect. See [Update the Commerce Search Index](https://help.salesforce.com/s/articleView?id=commerce.comm_search_index_build.htm&language=en_US).
- If multiple rules have the same target category or target search keyword, all the rules apply.
- Avoid creating conflicting rules. For example, don't create a boost rule and a bury rule for the same product and category.
- General updates to product categories don’t automatically update boost or bury rules. Update the rules if a product category change no longer aligns with the rule conditions.
- If [Semantic Search](https://help.salesforce.com/s/articleView?id=commerce.comm_einstein_semantic_search_top.htm&language=en_US) is enabled, there’s no guarantee that products show up in the same positions in search results, though results are broadly accurate.

1. In the navigation sidebar, select a store from the Store dropdown.
2. Select **Merchandising** | **Product Curation**.
3. Click **New**.
4. In the New Rule window, select the type of boost or bury rule you want to create.
    
    - Storewide—Included products are boosted or buried wherever they appear in your store. Limit to 25 storewide rules.
    - Category—Included products are boosted or buried within the target category. Limit to 50 category rules.
    - Keyword—Included products are boosted or buried within the search results of the target search keyword. Limit to 50 keyword rules.
    
    After you save the rule, you can’t update the type.
5. If you’ve selected a category or keyword type rule, enter the target category or target search keyword.
    
    After you save the rule, you can’t update the target.
6. Enter a name.
    
    After you save the rule, you can’t update the name.
7. Assign a start and end date.
8. Enter a locale. Rules are locale-specific. If your store supports multiple locales, create a rule for each required locale. If the same rule needs to be applied for all locales, use the All Locales option.
9. Use the slider to select the boost or bury score. '
10. In the Product Selection section, select how to identify products for this rule.
    
    - Rule Criteria—Define conditions based on product attributes to boost or bury matching products. The rule dynamically applies to all products that meet the defined conditions. If you select Rule Criteria:
    
    1. For **Apply Rule When**, select whether the rule applies when any condition matches or all conditions match.
    2. For each condition, select a resource, such as Brand or Color, an operator such as Equals or Contains, and enter a value.
        
        You can select only product attributes that are configured as searchable or filterable.
    3. Click **Add Condition** to add more conditions. You can define up to 10 conditions per rule.
    4. (Optional) Click **Preview Results** to review the products that match your conditions before saving the rule.
    
    - Manual Selection—Select specific products to boost or bury. If you select Manual Selection, assign single products. Don't add product sets, bundles, or product variation parent or child products. There's a maximum of 100 products per rule.
11. Click **Save**.

Run a full update of the commerce search index to apply the new or updated rule to your store.

#### See Also

- [Preview Merchandising Rules](https://help.salesforce.com/s/articleView?id=commerce.comm_preview_merchandising_rules.htm&release=264.0.0&type=5 "After you create merchandising rules for your B2B Commerce store, such as boost or bury rules, you can preview how the rules affect product positioning. Access the Preview screen from the Rules workspace.")
- [Pin Products to Category Pages](https://help.salesforce.com/s/articleView?id=commerce.comm_pin_products.htm&release=264.0.0&type=5 "Pin up to 10 products to fixed positions on B2B category pages to ensure that high-priority products appear first. Pinned products override the sorting order and always appear first in the order you define. By pinning products to category pages, you can prioritize high-margin items, contract SKUs, safety-critical products, or seasonal promotions without developer support. Pinning rules apply per category and can vary by store and locale.")