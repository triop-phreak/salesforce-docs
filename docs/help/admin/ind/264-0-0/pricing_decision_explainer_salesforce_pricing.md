---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 63307cddaa174ea37910943d75eaa980aa17806ff6f0e0ae22940823fcb246c7
title: Decision Explainer for Salesforce Pricing
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/pricing_decision_explainer_salesforce_pricing.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.pricing_decision_explainer_salesforce_pricing.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1a768ca3086a8bc23c175f4a310b64b9413a84cccb818887b1cecfb48b2762d4
description: Use Decision Explainer to customize the Salesforce Pricing waterfall structure and generate dynamic explanations for the resulting pricing outcomes.
products:
  - Revenue Cloud
release: "264"
---
# Decision Explainer for Salesforce Pricing

Use Decision Explainer to customize the Salesforce Pricing waterfall structure and generate dynamic explanations for the resulting pricing outcomes.

Decision Explainer is a service that provides insights into why a pricing procedure generated a specific result. For example, it can explain to your user why the final price of the list of items that they purchased seems higher than expected. With Decision Explainer, the pricing analyst can check the discounts applied for the items and the break-up of discounts to give your user the reason for their final charges.

Salesforce Pricing sends default success or failure messages that come with the solution, but doesn’t ship predefined decision explainer messages. To create a custom message, you must first create a message token, then a template for your message, and finally, map it to the appropriate context tag or resource.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)

Note Decision Explainer is compatible with all pricing elements that appear in the price waterfall.

To learn more, see [Decision Explainer](https://help.salesforce.com/s/articleView?id=ind.concept_decision_explainer.htm&language=en_US).

- **[Configure Decision Explainer for Price Waterfall](https://help.salesforce.com/s/articleView?id=ind.pricing_configure_decision_explainer_for_price_waterfall.htm&release=264.0.0&type=5)**  
    Map expression set message tokens and explainability message templates to pricing elements to customize the decision explanations in the price waterfall.