---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8a4b5639cf96766a31f3e2527faf710d4eae6c07c222daa70a9f9a2ef3d6ea09
title: Enable In-Agent Shopping and Checkout for B2B Buyers
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_b2b_shoppingagentproductdetails.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_b2b_shoppingagentproductdetails.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 17bcc622cc7a803587b7f328fe7be82d92c425f769f034958cf90a635b8d10ae
description: Improve customer engagement by displaying store UI components, such as product categories and product details, directly in agent interactions with buyers. The currency displayed is based on the buyer's locale. Buyers can also add simple products to their cart, view the cart summary, and clear the cart without navigating away from the agent.
products:
  - Cross Cloud
release: "262"
---
# Enable In-Agent Shopping and Checkout for B2B Buyers

Improve customer engagement by displaying store UI components, such as product categories and product details, directly in agent interactions with buyers. The currency displayed is based on the buyer's locale. Buyers can also add simple products to their cart, view the cart summary, and clear the cart without navigating away from the agent.

**Where:** This change applies to B2B Commerce in Developer, Enterprise, and Unlimited editions.

**How:** Add the Commerce Cart Management and Commerce Product Details topic to your agent, switch your messaging channel's embedded service to V2, and republish your store. Make sure that you add a Content Security Policy (CSP) trusted site for your domain URL.

If you're already using an agent, first add the subagents to the agent again, and then complete the steps outlined above.

#### See Also

- [_Salesforce Help_: Create a Guided Shopping Agent for a B2B Store](https://help.salesforce.com/s/articleView?id=commerce.comm_agent_guided_shopping_create_agent.htm&language=en_US)
- [_Salesforce Help_: Enable Markets for B2B Authenticated Users](https://help.salesforce.com/s/articleView?id=commerce.comm_markets_b2bauthbuyers.htm&language=en_US)
- [_Salesforce Help_: Add a Content Security Policy (CSP) Trusted Site for the Commerce Einstein Domain](https://help.salesforce.com/s/articleView?id=commerce.comm_einstein_csp_trusted_site_add.htm&language=en_US)