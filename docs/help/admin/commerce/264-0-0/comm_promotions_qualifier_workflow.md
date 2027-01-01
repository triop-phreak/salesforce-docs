---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d9937f97307ca6266c980bedaf37d80daadff7f59c021940aa8876372aa7fcb3
title: Choose What Qualifies for a Promotion for a B2B Store from Within the Guided Workflow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/comm_promotions_qualifier_workflow.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.comm_promotions_qualifier_workflow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 064e2c7364b65c4ee7edb8f779f0d85b637d349026814b62b21195f50426a604
description: Use a qualifier to set specific requirements for a discount to be added to a promotion. For example, you can require that customers spend a minimum amount to qualify for a percentage discount on a particular product.
products:
  - Commerce
  - B2B Commerce
release: "264"
---
# Choose What Qualifies for a Promotion for a B2B Store from Within the Guided Workflow

Use a qualifier to set specific requirements for a discount to be added to a promotion. For example, you can require that customers spend a minimum amount to qualify for a percentage discount on a particular product.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.comm_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

Before beginning these steps, complete the steps in [Create a Promotion Using the Guided Workflow](https://help.salesforce.com/s/articleView?id=commerce.comm_promotions_template.htm&release=264.0.0&type=5 "Draft a promotion with products and categories from your B2B store.")or [Create a Promotion Using the Guided Workflow with Einstein](https://help.salesforce.com/s/articleView?id=commerce.comm_promotions_smart.htm&release=264.0.0&type=5 "Draft a promotion for your B2B store with just a few clicks by using Einstein and Commerce data. Quickly create basic and advanced promotions using natural language instructions and generative AI.").

1. In the promotion’s guided workflow, next to the qualifier section, click **Add**.
2. Select a qualifier type to specify what you want to apply the qualifier to.
    - To base your qualifier on a specific product, select **Product**. You can have up to 200 product qualifiers. You can qualify all variants of the product or later use variation attributes to restrict the qualifier to specific variants of the variation base products.
    - To base your qualifier on a set of products in a catalog, select **Category**. You can add up to 25 category qualifiers. You can qualify all variants or later use variation attributes to restrict the qualifier to specific variants of the variation base products.
    - To base the qualifier on the transaction total, select **Transaction**. You can add one transaction total qualifier per promotion. Select this qualifier if you’re creating a promotion with an approaching discount alert.
3. Select a quantifier type to limit your promotion to either a quantity or an amount.
4. Enter a qualifier value.
    
    You can include up to four digits after the decimal point.
5. (Optional) Enter an approaching discount threshold value.
    
    This field is available only to promotions that target shipping, shipping rates, or transactions. This value determines when a customer sees an alert that their cart is approaching a discount. For example, if you set a qualifier amount at $100 and a threshold value at 70, customers see a message that their cart is approaching a discount when they have spent $70.
6. (Optional) To add more conditions to the discount, select **Apply Rules**.
    - Any Condition Is Met—The promotion is applied if any condition is met. For instance, the promotion offers a 10% discount on the entire order if the customer buys either red or purple shoes. The customer receives the 10% discount on the total purchase as long as they have either red or purple shoes in their cart.
    - All Conditions Are Met—The promotion is applied only if all conditions are met. For example, the promotion offers a 10% discount on the entire order only if the customer purchases both red and purple shoes.
7. Click **Add Rule**.
    
    - Target Type–The type of item to apply the discount to. For instance, to apply a discount to shoes, select Product as the rule’s target type. If the main target type is a parent product or a category, you can select an attribute as the rule’s target type.
    - Operator Type–The condition that determines which item within the target type is or isn’t eligible for a discount. For instance, to apply a discount to shoes, select Product as the rule’s target type, select **Is** as the operator type, and choose shoes as the target.
    - Target–The specific item or attribute value to apply the discount to‌. For example, if you select Product as the rule’s target type, you can enter shoes as the target. If the target type is an attribute, such as color, you can select a value, such as red, as the target.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/images/icon_note.png)
    
    Note Product search supports only product names. Searching by SKU, product ID, or custom attributes isn't supported.
8. Save your work.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/images/icon_example.png)

Example To encourage larger purchases, you want to discount all orders over $100, no matter what’s in the order. When you create a promotion qualifier:

- For Qualifier type, select **Transaction**.
- For Quantifier type, select **amount**.
- Set the value to 100.