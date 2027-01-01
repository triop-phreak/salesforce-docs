---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0d5b9403fa425af6a5c48de69d37e4110419f47c1415aed2bc81edbc3d07377c
title: Best Practices
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_forbearance_best_practices.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_forbearance_best_practices.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 608194ad62b0af466a8960520d9e68f5ef104ae6e4c4b523e754ffc1188c0f22
description: Understand upfront the consequences of your choices when building a Forbearance solution. These include choices involing Bots vs. existing Web-to-Case benefits, the pros and cons of building community portals vs. extending exisiting website capabilities, and security.
products:
  - Financial Services
release: "264"
---
# Best Practices

Understand upfront the consequences of your choices when building a Forbearance solution. These include choices involing Bots vs. existing Web-to-Case benefits, the pros and cons of building community portals vs. extending exisiting website capabilities, and security.

Use Einstein Bots vs. Web-to-Case

- Consider Einstein Bots to ease the load on your service agents. Bots can answer questions, handle intake, and capture requests that don't require a person to respond. That frees your agents to handle more complex issues. Bots can also gather pre-chat information to save your agents time. Use Bots as a potential way to deflect large volumes of cases before they begin. You can leverage Web-to-Case or existing process automation as an alternative to Bots.

Weigh Pros and Cons of a Community vs. an Existing Website

- Salesforce community portals provide an easy way to extend information that may already reside in your CRM directly to customers. Sure, your current website and CRM practices may adequately expose cases and any customer details that you are tracking without taking on the task of building a community cloud. Your customers can also leverage an existing website for capabilities such as single sign on. Once integrated with your CRM, however, community clouds offer a turnkey solution that requires little development, ties directly into your service platform, and will likely dramatically reduce traffic to your call center for high-volume requests such as COVID-19 loan modifications.

Secure Your Salesforce Community

- For public (unauthenticated) communities please follow the [best practices guidelines](https://help.salesforce.com/articleView?id=networks_secure_community.htm&type=5&language=en_US) on securing your salesforce community.

Secure Confidential Data

- Leverage Salesforce [Shield and platform encryption](https://help.salesforce.com/articleView?id=security_pe_overview.htm&type=5&language=en_US) to encrypt any highly confidential data.