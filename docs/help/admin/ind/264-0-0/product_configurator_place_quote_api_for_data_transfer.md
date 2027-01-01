---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 39ed675725a58ce94a57fa6fab220a84934a8b2cd2134f73d4ee411b13f640a8
title: Use Place Sales Transaction API for Data Transfer
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/product_configurator_place_quote_api_for_data_transfer.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.product_configurator_place_quote_api_for_data_transfer.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0bc1d7589776e1a488cfecadea62b26b09a8ffc5f4ae03d47ec4b7fbce7b20c9
description: Transfer data from a custom configurator to a quote or order in Revenue Cloud by using the Place Sales Transaction API. Choose whether the API runs the first-party configurator logic, such as configuration rules and product catalog validation, when it creates or updates the quote or order.
products:
  - Revenue Cloud
release: "264"
---
# Use Place Sales Transaction API for Data Transfer

Transfer data from a custom configurator to a quote or order in Revenue Cloud by using the Place Sales Transaction API. Choose whether the API runs the first-party configurator logic, such as configuration rules and product catalog validation, when it creates or updates the quote or order.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5" title="Your Revenue Cloud license determines the functional areas, solutions, and Billing features available in your Salesforce org.">the Revenue Cloud Growth license or the Revenue Cloud Advanced license</a></td></tr></tbody></table>

To create or update a quote or order, send a POST request to the `/connect/rev/sales-transaction/actions/place` resource. Include the quote or order records in the `graph` property, and use the `configurationPref` property to control how configuration runs.

## Choose How Configuration Runs

Set `configurationPref.configurationMethod` to one of these values.

 
| Value | Description |
| --- | --- |
| `Skip` (default) | Skips configuration. |
| `Force` | Runs configuration. |
| `System` | The system determines whether to run configuration. |

Use `configurationPref.configurationOptions` to choose which configuration tasks run.

- `validateProductCatalog` runs validations against the product catalog.
- `validateAmendRenewCancel` runs amend, renew, and cancel validations.
- `executeConfigurationRules` runs configuration rules.
- `addDefaultConfiguration` adds default configurations.

## Example: Create a Quote and Run Configuration

This request creates a quote with one quote line item. `configurationMethod` is set to `Force`, so the API runs configuration with the specified options.

```json
POST /services/data/vXX.X/connect/rev/sales-transaction/actions/place
{
  "pricingPref": "System",
  "configurationPref": {
    "configurationMethod": "Force",
    "configurationOptions": {
      "validateProductCatalog": true,
      "validateAmendRenewCancel": true,
      "executeConfigurationRules": true,
      "addDefaultConfiguration": true
    }
  },
  "graph": {
    "graphId": "createQuote",
    "records": [
      {
        "referenceId": "refQuote",
        "record": {
          "attributes": {
            "method": "POST",
            "type": "Quote"
          },
          "Name": "Quote_Acme",
          "Pricebook2Id": "01sDU000000JvhbYAC"
        }
      },
      {
        "referenceId": "refQuoteLine0",
        "record": {
          "attributes": {
            "method": "POST",
            "type": "QuoteLineItem"
          },
          "QuoteId": "@{refQuote.id}",
          "Product2Id": "01tDU000000F7b8YAC",
          "PricebookEntryId": "01uDU000000fxt2YAA",
          "UnitPrice": 100,
          "Quantity": 1
        }
      }
    ]
  }
}
```

## Move from the Place Quote or Place Order API

The Place Quote API (`/commerce/quotes/actions/place`) and the Place Order API (`/commerce/sales-orders/actions/place`) are deprecated as of API version 63.0. If you send custom configurator data by using either API, update your requests to use the Place Sales Transaction API.

1. Send requests to the `/connect/rev/sales-transaction/actions/place` resource.
2. Replace the `configurationInput` property with `configurationPref.configurationMethod`. To skip configuration, set the value to `Skip`. To run configuration, set the value to `Force`. See [Choose How Configuration Runs](https://help.salesforce.com/s/articleView?id=ind.product_configurator_place_quote_api_for_data_transfer.htm&release=264.0.0&type=5).
3. Move the `configurationOptions` property inside the `configurationPref` property.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)

Note In the Place Quote and Place Order APIs, configuration runs by default because the default value of `configurationInput` is `RunAndBlockErrors`. In the Place Sales Transaction API, the default value of `configurationMethod` is `Skip`, so configuration doesn't run unless you set the value to `Force` or `System`.

This example shows the configuration properties in a Place Quote API request.

```json
{
  "configurationInput": "RunAndBlockErrors",
  "configurationOptions": {
    "validateProductCatalog": true,
    "validateAmendRenewCancel": true,
    "executeConfigurationRules": true,
    "addDefaultConfiguration": true
  },
  "graph": { ... }
}
```

This example shows a Place Sales Transaction API request that runs configuration with the same options.

```json
{
  "configurationPref": {
    "configurationMethod": "Force",
    "configurationOptions": {
      "validateProductCatalog": true,
      "validateAmendRenewCancel": true,
      "executeConfigurationRules": true,
      "addDefaultConfiguration": true
    }
  },
  "graph": { ... }
}
```

#### See Also

- [Custom Configurator Development with First-Party Configurator APIs](https://help.salesforce.com/s/articleView?id=ind.product_configurator_build_custom_configurator_using_first_party_configurator_api.htm&release=264.0.0&type=5 "Build a custom configurator UI that uses the same configuration logic as the first-party configurator. Call the Product Configurator Business APIs from your own front-end application to configure products, run rules, get prices, and save configurations.")
- [Invoke the Place Sales Transaction API in a Flow](https://help.salesforce.com/s/articleView?id=ind.qocal_invoke_place_sales_transaction_in_a_flow.htm&release=264.0.0&type=5 "Invoke the Place Sales Transaction (PST) API to create, update, and delete quotes and orders and price their related products and services. Before you can invoke the action, create and set the values of an Apex-defined variable to use as the graph input for the action. You can use the other inputs to configure how Salesforce prices and validates the quote or order. The action returns the ID of the sales transaction as well as status information.")
- [Understand the Order of Execution for Place Sales Transaction](https://help.salesforce.com/s/articleView?id=ind.pricing_understand_the_order_of_execution_for_place_sales_transaction.htm&release=264.0.0&type=5 "When you create or update a quote or order using the Place Sales Transaction API, Revenue Cloud processes the request through a defined order of execution. This order describes how configuration, pricing, Apex hooks, and automation run during transaction processing. Understanding this order helps you determine where pricing logic runs and how context data is processed when using Place Sales Transaction.")
- [Revenue Cloud Developer Guide: Place Sales Transaction (POST)](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-resources-place-sales-transaction.html)
- [Revenue Cloud Developer Guide: Sales Transaction Input](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-requests-place-sales-transaction-input.html)
- [Revenue Cloud Developer Guide: Configurator Preference Input](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-requests-configurator-preference-input.html)