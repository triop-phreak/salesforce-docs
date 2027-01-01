---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f01881938ad4b8e43de240e2765d2d65dc692691c517027bacbd827a68133258
title: Point of Sale (POS)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_concept_user_point_of_sale.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_concept_user_point_of_sale.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 27d275c0f25966bda62c404f964b3e16878080d7b6cf915560be7a1226aa63bc
description: Point of sale (POS) or secondary displays aid in sale and promotion of new products, seasonal merchandise, or even popular products. Drive in-store product visibility and improve sales by recording POS in stores and conducting POS audits as part of field execution activities. POS is supported in store audit questions but not in product related surveys.
products:
  - Consumer Goods
release: "264"
---
# Point of Sale (POS)

Point of sale (POS) or secondary displays aid in sale and promotion of new products, seasonal merchandise, or even popular products. Drive in-store product visibility and improve sales by recording POS in stores and conducting POS audits as part of field execution activities. POS is supported in store audit questions but not in product related surveys.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_user-264-0-0-production-enus/c8918d09-ee7d-44b4-96bc-a8b9cd3faea6/images/icon_note.png)

Note Check out this feature in Salesforce Go! Explore more content and discover related features. See [Discover and Set Up Features With Salesforce Go](https://help.salesforce.com/s/articleView?id=xcloud.setup_salesforce_go.htm&type=5&language=en_US).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_user-264-0-0-production-enus/c8918d09-ee7d-44b4-96bc-a8b9cd3faea6/images/icon_note.png)

Note The POS feature is available only with the Consumer Goods Cloud Enhanced Model.

POS are placements other than the regular retail display units such as refrigerators, freezers, and vending machines. In the Consumer Goods Cloud, a POS record is linked to an account and stores information about all the POS items related to that account. Based on the one-to-many relation, a store or account can have multiple POS items assigned to it. Admins can create a POS template for various types of POS, including the typical ones such as:

- Cigarette Carrier
- Dairy Case
- Freezer
- Refrigerator
- Sales Counter
- Shelf
- Cigarette Sales Panel
- Vending Machine

By using a POS template that references any of these POS types, you can create multiple POS records for an account. For example, in the NTO 201 store, there are 3 types of cigarette carriers based on the number of cigarette cases it can hold, such as, 15, 20, and 25 cases of cigarettes respectively. To record and subsequently audit these 3 cigarette carriers as POS items, first create a POS template with the cigarette carrier type of POS. Then, by using this POS template, create a POS record for each of the mentioned quantities in the NTO 201 account.

You can create, update, delete, or discontinue a POS. A POS record typically has a validity time frame, which on expiration the POS item can be either discontinued or deleted. For example, discontinue a shelf type of POS containing seasonal products.

POS can be associated with assets. The hardware or high value assets within POS are tracked and managed through Asset Management.

- **[Create a POS](https://help.salesforce.com/s/articleView?id=ind.cg_task_user_create_a_pos.htm&release=264.0.0&type=5)**  
    Itemize and track the POS set up in your store.
- **[Discontinue a POS](https://help.salesforce.com/s/articleView?id=ind.cg_task_user_discontinue_a_pos.htm&release=264.0.0&type=5)**  
    Discontinue a POS when it is no longer applicable or when its products expire. For example, POS for seasonal products, non-moving or obsolete products.