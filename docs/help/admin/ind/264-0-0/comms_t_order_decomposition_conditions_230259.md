---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1ec3c540555268af2eeecb7a45fc462b4e97b4434c6230fdbda0608a37510905
title: Order Decomposition Conditions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_order_decomposition_conditions_230259.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_order_decomposition_conditions_230259.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8e1133a19fa694e0bcc0230c272733505e0c2e38bbdc607f3de64d90a0fe1d31
description: Decomposition relationships sometimes have associated conditions. A condition rule places a condition on the decomposition relationship. Order Management initiates decomposition of an order item only if the specified condition evaluates as true. Otherwise, Order Management skips the decomposition relationship.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Order Decomposition Conditions

Decomposition relationships sometimes have associated conditions. A condition rule places a condition on the decomposition relationship. Order Management initiates decomposition of an order item only if the specified condition evaluates as true. Otherwise, Order Management skips the decomposition relationship.

Condition rules can evaluate attributes or fields on the order item, as well as other fields that are related to the order item as long as the entire order is included in the fulfillment request.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/images/icon_note.png)

Note

Condition data is case-sensitive, and are supported only on the first level of decomposition, not on subsequent levels.

**Decomposition Conditions**

![The Decomposition page, showing conditions and the list of possible operators.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/om__ltn__conditions.png)

If the Source Attribute/Field is left blank and there is a value in the Value field, then the condition evaluates to True or False, depending on the operator:

- If the operator is =, then the condition evaluates to False.
- If the operator is !=, then the condition evaluates to True.
- If the operator is contains, then the condition evaluates to False.
- If the operator is doesnotcontain, then the condition evaluates to True.

- If the value for an attribute is not set and there is no default value, then the value of that attribute is considered null. Null values are carried to an empty string.
- If an attribute is missing from a product, the particular mapping rule or condition is considered invalid and ignored. Invalid conditions evaluate to false.
- Similarly, a field is considered null if it is null in the database. If the field referred to in a mapping rule or condition does not exist, the corresponding condition or mapping rule is considered invalid.

In Order Management Standard, if an attribute on the left-side has a value of 0, the right-side is left blank, and the operator is =, !=, <, >, <=, or >=, then the empty value on the right side will be considered 0 and the condition is considered True.

You can choose **Single Condition** for simple situations, but conditions can also be nested so that they allow complex boolean structures, such as AND, OR, and NOT. Choose the attribute and value and then save the conditions.

![A sample setup of conditions with AND and NOT operations.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/om_conditions.png)