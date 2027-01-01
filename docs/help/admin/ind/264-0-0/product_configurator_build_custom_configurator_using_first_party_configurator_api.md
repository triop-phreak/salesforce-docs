---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6a0fa9a3e0a047cefd327cbad4913117a72bdbff4a6510604b9cf9fe73cd93d0
title: Custom Configurator Development with First-Party Configurator APIs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/product_configurator_build_custom_configurator_using_first_party_configurator_api.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.product_configurator_build_custom_configurator_using_first_party_configurator_api.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4b7eb05698a5150561cf87d31597d8d8b2370bc23ac7f2600bd116493e20fcf9
description: Build a custom configurator UI that uses the same configuration logic as the first-party configurator. Call the Product Configurator Business APIs from your own front-end application to configure products, run rules, get prices, and save configurations.
products:
  - Revenue Cloud
release: "264"
---
# Custom Configurator Development with First-Party Configurator APIs

Build a custom configurator UI that uses the same configuration logic as the first-party configurator. Call the Product Configurator Business APIs from your own front-end application to configure products, run rules, get prices, and save configurations.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5" title="Your Revenue Cloud license determines the functional areas, solutions, and Billing features available in your Salesforce org.">the Revenue Cloud Growth license or the Revenue Cloud Advanced license</a></td></tr></tbody></table>

The Product Configurator Business APIs are REST APIs that give your UI access to the same configuration rules, qualification rules, and pricing that the first-party configurator uses. The APIs are stateless, so design your UI to save and load configuration state between calls. The APIs are available as Connect REST APIs and as a wire adapter. See [Product Configurator Business APIs](https://developer.salesforce.com/docs/revenue/revenue-management/guide/product-configurator-business-api-overview.html) in the Revenue Cloud Developer Guide.

## Choose Which Services Run

In each request, use the `configuratorOptions` property to control which services run. For example, you can skip pricing while a user selects options and then turn on pricing to show the final price.

- `executePricing` and `pricingProcedure` control whether pricing runs and which pricing procedure to use.
- `executeConfigurationRules` controls whether configuration rules run.
- `qualifyAllProductsInTransaction` controls whether qualification rules run on all products in the context.
- `validateProductCatalog` and `validateAmendRenewCancel` control whether catalog validations and amend, renew, and cancel validations run.
- `addDefaultConfiguration` controls whether the default configuration is added.
- `returnProductCatalogData` controls whether product catalog data is returned. Set it to `false` or leave it out when you use the APIs without the Product Configurator UI.
- `explainabilityEnabled` controls whether the APIs collect metadata about how the solver reached its result.

For all properties, see [Configurator Options Input](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-requests-configurator-options-input.html) in the Revenue Cloud Developer Guide.

## Product Configurator Business API Resources

A custom configurator usually starts a configuration by calling the `configure` resource for a quote or order line item. The response includes a `transactionContextId`. Pass this ID in each later request so that your changes apply to the same configuration. When the user finishes, pass the same ID to the Place Sales Transaction API to create or update the quote or order.

A custom configurator typically uses these resources.

 
| Task | Resource |
| --- | --- |
| Get and update a product configuration, run configuration rules, and get prices. | `/connect/cpq/configurator/actions/configure` |
| Create a configuration session for a transaction. | `/connect/cpq/configurator/actions/load-instance` |
| Add, update, or delete products and other nodes in a configuration. | `/connect/cpq/configurator/actions/add-nodes`, `/connect/cpq/configurator/actions/update-nodes`, and `/connect/cpq/configurator/actions/delete-nodes` |
| Set the quantity of a product. | `/connect/cpq/configurator/actions/set-product-quantity` |
| Run rules for a quote or order. | `/revenue/product-configurator/rules/actions/execute` |
| Get the JSON representation of a configuration to display in your UI or to store in an external system. | `/connect/cpq/configurator/actions/get-instance` |
| Set a configuration instance that's stored outside Salesforce. | `/connect/cpq/configurator/actions/set-instance` |
| Save a configuration instance. | `/connect/cpq/configurator/actions/save-instance` |

If you call the APIs from an external website, include the site name in the resource URL. For request and response details, see [Product Configurator Business APIs](https://developer.salesforce.com/docs/revenue/revenue-management/guide/product-configurator-business-api-overview.html) in the Revenue Cloud Developer Guide.

## Transfer the Configuration to a Quote or Order

After a user finishes the configuration, use the Place Sales Transaction API to create or update the quote or order. Pass the `transactionContextId` from the configurator to the Place Sales Transaction API so that the API doesn't have to rebuild the records in a graph. You can also choose whether the Place Sales Transaction API runs the first-party configurator logic again. See [Use Place Sales Transaction API for Data Transfer](https://help.salesforce.com/s/articleView?id=ind.product_configurator_place_quote_api_for_data_transfer.htm&release=264.0.0&type=5 "Transfer data from a custom configurator to a quote or order in Revenue Cloud by using the Place Sales Transaction API. Choose whether the API runs the first-party configurator logic, such as configuration rules and product catalog validation, when it creates or updates the quote or order."), and [Place Sales Transaction (POST)](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-resources-place-sales-transaction.html) in the Revenue Cloud Developer Guide.

## Troubleshoot Your Configurator

To find out why a configuration returned an unexpected result, set up configuration logs, and then set `explainabilityEnabled` to `true` in your requests. See [Set Up Product Configuration Logs](https://help.salesforce.com/s/articleView?id=ind.revenue_product_configuration_logs_set_up.htm&release=264.0.0&type=5 "Set up configuration logs to monitor and troubleshoot product performance. Create a permission set with the Read and write configuration logs user permission and assign the permission set to users, then select values for Decision Explainer setup objects.").

#### See Also

- [Enable Product Configurator](https://help.salesforce.com/s/articleView?id=ind.product_configurator_enable_product_configurator.htm&release=264.0.0&type=5 "Give users the ability to configure products at run time and access all Product Configurator features.")
- [Product Configurator Permission Sets](https://help.salesforce.com/s/articleView?id=ind.product_configurator_product_configurator_permissions.htm&release=264.0.0&type=5 "Product Configurator is managed by users with varying roles and expertise. Give users appropriate access by assigning prebuilt permission sets or custom permission set groups.")
- [Product Configurator Limits](https://help.salesforce.com/s/articleView?id=ind.product_configurator_limits.htm&release=264.0.0&type=5 "Review the default limits for Product Configurator before you configure products, define configuration rules, or create constraint models.")
- [Set Up Context Definitions](https://help.salesforce.com/s/articleView?id=ind.product_configurator_set_up_constraint_engine_context_definitions.htm&release=264.0.0&type=5 "Update the extended SalesTransactionContext context definition and set up a custom asset context definition.")