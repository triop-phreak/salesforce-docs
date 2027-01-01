---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2eb78f6475a7e848bb52978c6bd2889f448d74323742be47091070f9a63a94e8
title: Einstein Prompts for Creating Promotions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/comm_prompts_for_promotions_smart.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.comm_prompts_for_promotions_smart.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8dd039c591d2481d57ec6301967d5e0b74c774ddde74a4c49c094ad0efd8372c
description: When creating promotions with Einstein, use natural language text to describe the promotion.
products:
  - Commerce
  - B2B Commerce
release: "264"
---
# Einstein Prompts for Creating Promotions

When creating promotions with Einstein, use natural language text to describe the promotion.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.comm_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d42766e59">User Permissions
            Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d42766e59 ">To create promotions with Einstein:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d42766e59 ">Smart Commerce Promotions and Recommendations</td>

        </tr>
      </tbody>
    </table>

Include specific words and phrases in your instructions.

 
| Words and Phrases | Example |
| --- | --- |
| To identify a category or product, use the term “category” or “product” and put the item in single quotes. | Get 25% off the product ‘tennis shoes’. |
| For a buy-one-get-one promotion, use “BOGO” in the instructions. | BOGO deal: Buy an ‘Alpine Energy Drink’ and get $5 USD off the second one. |

Use the exact adjustment type name in your instructions.

 
| Adjustment Type | Example |
| --- | --- |
| Fixed amount off unit price | Enjoy this summer promotion! Get a fixed $25 USD off the unit price on the product ‘Tennis Shoes’. |
| Fixed amount off transaction | Special loyal customer promotion! Get a fixed $50 USD off the transaction. |
| Fixed amount off line item total | Enjoy this tennis essentials promotion. Buy any items in category ‘Tennis Rackets’ and get a fixed $50 USD off the line item total. |
| Percentage discount | Enjoy this summer promotion! Buy a minimum of 2 ‘Tennis Shoes’ and get 25% off. |
| Fixed price | Enjoy this tennis essentials promotion. Buy any product from the category ‘Tennis Balls’ and get it for a fixed price of $3 USD. |
| Total fixed price | Enjoy this tennis essentials promotion. Buy any 2 products from the category ‘Tennis Rackets’ and get them for a total fixed price of $75 USD. |
| Bonus product | Enjoy this limited-time offer. Spend $100 and get a “Tote Bag” at no additional cost. |

#### See Also

- [Create a Promotion Using the Guided Workflow with Einstein](https://help.salesforce.com/s/articleView?id=commerce.comm_promotions_smart.htm&release=264.0.0&type=5 "Draft a promotion for your B2B store with just a few clicks by using Einstein and Commerce data. Quickly create basic and advanced promotions using natural language instructions and generative AI.")
- [Einstein Generative AI](https://help.salesforce.com/s/articleView?id=ai.generative_ai_about.htm&type=5&language=en_US)
- [Einstein Generative AI & Trust](https://help.salesforce.com/s/articleView?id=ai.generative_ai_trust_overview.htm&type=5&language=en_US)
- [Enable Einstein Generative AI](https://help.salesforce.com/s/articleView?id=ai.generative_ai_enable.htm&type=5&language=en_US)