---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2fd79771f0d6dde4aeb3ea0c2703952dc4d66deccae7166357d64e590ee746e5
title: Data Expressions for Commerce User Fields
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/comm_components_expressions_user_fields.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.comm_components_expressions_user_fields.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cf947db96b2204b77f4586405f57e8be6f477db4c790d62fc656aa499ea20b3f
description: Use these data expressions on any LWR store page.
products:
  - Commerce
  - B2B Commerce
release: "264"
---
# Data Expressions for Commerce User Fields

Use these data expressions on any LWR store page.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.comm_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

  
| Data | Expression | Description |
| --- | --- | --- |
| Buyer Groups | {!User.Commerce.BuyerGroups} | List of buyer groups associated with the user. |
| Effective Account ID | {!User.Commerce.EffectiveAccount.id} | ID of the buyer account or guest buyer profile. |

#### See Also

- [Use Expressions to Add Dynamic Data to LWR Sites](https://developer.salesforce.com/docs/atlas.en-us.exp_cloud_lwr.meta/exp_cloud_lwr/advanced_expressions.htm)