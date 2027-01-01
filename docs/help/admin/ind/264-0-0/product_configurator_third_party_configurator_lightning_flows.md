---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dc3873833a7b32302b8662339ecec86785f6e4b48a55b878f8326d914de43a81
title: Third-Party Configurator Lightning Flows
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/product_configurator_third_party_configurator_lightning_flows.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.product_configurator_third_party_configurator_lightning_flows.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6d8497e9b7018061ae50e645a476cfe6b3019707591c3ed74428b6f427b31a5f
description: Third-party users can build a third-party configurator as a replacement to the first-party configurator using the screen-based lightning flows. The screen-based lightning flow is either included in the managed package or custom built in the org.
products:
  - Revenue Cloud
release: "264"
---
# Third-Party Configurator Lightning Flows

Third-party users can build a third-party configurator as a replacement to the first-party configurator using the screen-based lightning flows. The screen-based lightning flow is either included in the managed package or custom built in the org.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5" title="Your Revenue Cloud license determines the functional areas, solutions, and Billing features available in your Salesforce org.">the Revenue Cloud Growth license or the Revenue Cloud Advanced license</a></td></tr></tbody></table>

Both first-party and third-party configurators receive the same data when the screen-based Lightning Flow launches during a configuration process.

```
"configuratorContext": {
"transactionId": <the quote/order ID being configured>,
"transactionLineId": <the quote/order item ID being configured>,
"parentName": <the quote/order name>,
"origin": <"Quote" | "Order">,
"addedNodes": [{
"id": <a synthetic quote/order item Id>,
"pricebookEntry": <Pricebook Entry Id>,
"productSellingModel": <Product Selling Model Id>,
"unitPrice": <Unit Price>,
"quantity": <Quantity>,
"product": <Product2 Id>,
"businessObjectType": <QuoteLineItem or OrderItem>
}]
}
```

When the screen-based Lightning Flow built with the required data format, the screen-based Lightning Flow can be assigned to specific products, product classifications, or even entire organizations, where it functions as the designated configurator.

Third-party configurators offer greater flexibility. Third-party configurators can have their own solutions from scratch, bypassing features like Salesforce Pricing, Context Service, Configurator API, and Business Rules Engine. Third-party configurators can use any Salesforce APIs that are required. There’s no obligation to use any of the Revenue Cloud specific APIs.

#### See Also

- [Define Product Configuration Flows](https://help.salesforce.com/s/articleView?id=ind.product_configurator_create_a_product_configuration_flow.htm&release=264.0.0&type=5 "The product configuration flow provides a layout for configuring the products and previewing the user experience in real time. The flow provides a simple layout for defining attribute details, ensuring a smooth buying experience for your customers.")