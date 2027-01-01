---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 201c6ead83971c744a1f5fbfc7fdf3137592c9ec674e0f91ad75cda570631767
title: Extend Advanced Pricing for Your B2B Store
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/comm_customize_advanced_pricing.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.comm_customize_advanced_pricing.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b49a5bec48a3cb5632eb98ed5b19d79222b2319ea691e6bfaf049bd26bb14f79
description: After you set up Advanced Pricing, extend it to fit your store’s pricing logic. Use pricing procedure plans to run more complex pricing flows, and use custom fields to bring your own Account and Product attributes into pricing.
products:
  - Commerce
  - B2B Commerce
release: "264"
---
# Extend Advanced Pricing for Your B2B Store

After you set up Advanced Pricing, extend it to fit your store’s pricing logic. Use pricing procedure plans to run more complex pricing flows, and use custom fields to bring your own Account and Product attributes into pricing.

These extensions are optional. Advanced Pricing works without them, but they give you more control when your store needs pricing logic beyond the default setup.

- **[Pricing Procedure Plans for B2B Stores](https://help.salesforce.com/s/articleView?id=commerce.comm_pricing_procedure_plans.htm&release=264.0.0&type=5)**  
    Use procedure plans to customize how prices are calculated in your B2B store. A procedure plan is a framework that combines your pricing procedure with optional custom code (Apex hooks). The procedure plan defines the sequence that your custom logic and pricing procedure follow to calculate the final price.
- **[Use Custom Fields in B2B Pricing Procedure](https://help.salesforce.com/s/articleView?id=commerce.comm_pricing_context_extension.htm&release=264.0.0&type=5)**  
    Customize pricing rules by integrating custom fields into your pricing procedure. Extend the standard Commerce context definition to add your custom Account and Product attributes, such as Loyalty Status or Product Capacity. Map these attributes to the pricing context so they're available for use in your pricing procedure.