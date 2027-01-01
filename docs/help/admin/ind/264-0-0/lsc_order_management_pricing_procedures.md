---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 25fb028c007f873f01baee5a0240b08a2d0459ede5f539f007d455924c046041
title: Pricing Procedures
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_order_management_pricing_procedures.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_order_management_pricing_procedures.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 15e34a07b404b18ae5d3d18fd1c9c44531346c5e51aa4db02df9d2947a87ea3a
description: Pricing procedures helps you implement dynamic pricing rules and efficiently calculate a product's final net price—acting as the core engine for pricing calculations. Define the sequence of pricing steps that are performed during price calculation. They specify which pricing elements to apply, and in what order.
products:
  - Life Sciences
release: "264"
---
# Pricing Procedures

Pricing procedures helps you implement dynamic pricing rules and efficiently calculate a product's final net price—acting as the core engine for pricing calculations. Define the sequence of pricing steps that are performed during price calculation. They specify which pricing elements to apply, and in what order.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_important.png)

Important Life Sciences Cloud supports on-save pricing only. Salesforce recalculates a quote's prices when a field rep saves the quote, not as they edit line items.

- **[Create a Pricing Procedure](https://help.salesforce.com/s/articleView?id=ind.lsc_order_management_create_pricing_procedure.htm&release=264.0.0&type=5)**  
    The pricing procedure defines the pricing rules and discount elements that are run when calculating prices for quotes. Create one pricing procedure with Life Sciences Commercial as its Usage Subtype. This procedure can coexist in the same org as procedures for other business units, and is applicable for both web and iPads. All Life Sciences Cloud quoted orders are routed to this procedure and not to any other procedures in your org. You can't delete a procedure that is currently set as the default.
- **[Pricing Elements](https://help.salesforce.com/s/articleView?id=ind.lsc_order_management_pricing_elements.htm&release=264.0.0&type=5)**  
    Pricing elements are the fundamental building blocks used to construct a pricing procedure. Use these elements to define how Salesforce calculates and applies prices for quoted orders.

#### See Also

- [Build Your Pricing Procedures Using Salesforce Pricing](https://help.salesforce.com/s/articleView?id=ind.pricing_pricing_procedures.htm&type=5&language=en_US)