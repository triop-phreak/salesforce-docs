---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 36cdbaba5a3485f408638d610882a8c27fa339751a0421827e851815a6342561
title: Set Up Pricing Discount for Multiroot Quotes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_set_up_pricing_discount.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_set_up_pricing_discount.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c7be69b0dea26463013d5016f7c1115618850bd0aa92d5174e3400228f04969b
description: Pricing Discount is an out-of-the-box solution used for calculating discounts on premiums for multiroot quotes. Your users can set up how discounts are calculated and applied to root-level products during the rating process.
products:
  - Insurance
release: "264"
---
# Set Up Pricing Discount for Multiroot Quotes

Pricing Discount is an out-of-the-box solution used for calculating discounts on premiums for multiroot quotes. Your users can set up how discounts are calculated and applied to root-level products during the rating process.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with the Insurance Industries managed package.</td></tr></tbody></table>

Complete these setup tasks:

1. [Add attributes](https://help.salesforce.com/s/articleView?id=ind.insurance_add_attributes_directly_to_a_root_product_spec_606113.htm&type=5&language=en_US) and configure ‌them for rating at the root-product level.
    
    These attributes store the quote metadata that contains the number of root products in the quote.
2. Create your own [integration procedure](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_integration_procedures_48334.htm&type=5&language=en_US) by using Omnistudio to calculate the pricing discount for multiroot quotes. This integration procedure adds the number of root products in the quote to the attributes ‌created earlier.
    
    - Create and configure an [integration procedure](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_integration_procedures_48334.htm&language=en_US).
    - In the Input Parameters pane, specify these key-value pairs.
        - ContextId: _quote ID_
        - RootQLI: _RootQLIId_
3. Create a [decision matrix](https://help.salesforce.com/s/articleView?id=ind.decision_matrices.htm&type=5&language=en_US). The decision matrix contains the mapping between the number of root products and the discount percentage.
4. To calculate the discount, build an [expression set](https://help.salesforce.com/s/articleView?id=ind.expression_sets.htm&type=5&language=en_US) or modify an existing expression set.
    
    This expression set uses the decision matrix created previously to determine the discount. For example, if a user wants to apply a discount at the coverage level, the discount percentage decision matrix must be called in the coverage calculation step of the expression set.