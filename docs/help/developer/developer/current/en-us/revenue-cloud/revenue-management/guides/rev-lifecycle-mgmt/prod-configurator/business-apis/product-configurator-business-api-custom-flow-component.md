---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8467404445b7b71f8d04996a24dfbfdcdfce9bfa7b7d90550b1c7d028fdaadf3
title: Call the Product Configurator Business API from a Custom Flow Component
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/prod-configurator/business-apis/product-configurator-business-api-custom-flow-component.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/product-configurator-business-api-custom-flow-component.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e5a48945ffe234c9a55c7e631f848b1fbec309d0f2a21c92d1ea0e5534545f7d
products:
  - Revenue Cloud
---

# Call the Product Configurator Business API from a Custom Flow Component

Call the Product Configurator Business API from a custom component in the Product Configurator flow, and use the configurator's transaction context ID so that your calls run in the same configuration session as the configurator.

To use the configurator's transaction context ID, your custom Lightning web component must be on the same flow screen as the Product Configurator Data Manager component, with an input property mapped to the Data Manager's `configuratorContextId` output. The property gets its value after the configurator loads the transaction. Until then, the property is empty.

To build the component, see [Create Flow Screen Components](https://developer.salesforce.com/docs/platform/lwc/guide/use-flow-screens.html) in the Lightning Web Components Developer Guide. To add it to the flow, see [Add a Custom Component That Calls the Product Configurator Business API](https://help.salesforce.com/s/articleView?id=ind.product_configurator_add_custom_component_business_api.htm) in Salesforce Help.

**note:** Don't confuse `configuratorContextId` with the Data Manager's `contextId` input property (Transaction Context ID). You use `contextId` to seed the configuration session. You use `configuratorContextId` to read the context ID of the session that's running.

## Pass the Context ID in the Request

To call the Product Configurator Business API in the configurator's session:

1. Get the value of `configuratorContextId` from the flow.
2. In the request body, set `transactionContextId` to that value. Include the IDs of the transaction and the transaction line that's being configured.
3. Send a POST request to the [`/connect/cpq/configurator/actions/configure`](https://developer.salesforce.com/docs/revenue/revenue-management/guide/resources/connect-resources-product-configurator-configure.md) resource.

Because the request uses the same context ID as the configurator, the API acts on the configuration that the user is working on.

This example shows a request body.



```nolang
{
  "transactionId": "0Q0DE000000ISHJs81",
  "transactionLineId": "0QLDE000000IBXw4AO",
  "transactionContextId": "008d27d7-e004-4906-a949-ee7d7c323c77"
}
```

For the complete list of request properties, see [Configurator Input](https://developer.salesforce.com/docs/revenue/revenue-management/guide/requests/connect-requests-configurator-input.md).

## Additional Ways to Call the API

You can also pass the `configuratorContextId` value from the flow to one of these actions to call the Product Configurator Business API.

- Apex action: Create an invocable Apex action that takes the context ID as an input, calls the Product Configurator Business API, and returns the results to the flow.
- HTTP Callout action: Add an HTTP Callout action to the flow that sends the request body with the context ID as `transactionContextId`.

## See Also

- [Configuration (POST)](https://developer.salesforce.com/docs/revenue/revenue-management/guide/resources/connect-resources-product-configurator-configure.md)
- [Configurator Input](https://developer.salesforce.com/docs/revenue/revenue-management/guide/requests/connect-requests-configurator-input.md)
- [Create Flow Screen Components](https://developer.salesforce.com/docs/platform/lwc/guide/use-flow-screens.html) (Lightning Web Components Developer Guide)
- [Add a Custom Component That Calls the Product Configurator Business API](https://help.salesforce.com/s/articleView?id=ind.product_configurator_add_custom_component_business_api.htm) (Salesforce Help)
