---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 256df396f33aa9dd3b43f6d768d4da146ba67a5c5e010083beb51f52e3f38a25
title: Configuration Rules in Business Rules Engine
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/product_configurator_configuration_rule_details.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.product_configurator_configuration_rule_details.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d13f8ae6c6287bb84085d4f30e3077892230f4eb615259d241c7c330d6198911
description: Configuration rules streamline the product configuration experience and reduce configuration errors.
products:
  - Revenue Cloud
release: "264"
---
# Configuration Rules in Business Rules Engine

Configuration rules streamline the product configuration experience and reduce configuration errors.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5" title="Your Revenue Cloud license determines the functional areas, solutions, and Billing features available in your Salesforce org.">the Revenue Cloud Growth license or the Revenue Cloud Advanced license</a></td></tr></tbody></table>

## Rule Scope

You can apply configuration rules at three levels.

- When the rule scope is Product, the rule applies to the attributes of a single product, irrespective of its hierarchy in the quote or order.
- When the rule scope is Bundle, the rule applies to all the child products within the root product of a bundle.
- When the rule scope is Transaction, the configuration rule applies across all the line items in a transaction, such as a quote or an order.

![Product Configuration Rule page with the Rule Scope picklist](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/prod_config/product_configuration_rule_scope.png)

For example, you create a transaction-level rule stating that the Standard Warranty product can't be included with the Premium Support Package product in the same order or quote. Your quote includes the Server Configuration bundle and the Network Equipment bundle. The Network Equipment bundle contains the Premium Support Package product. So, if a sales rep tries to add the Standard Warranty product to the Server Configuration bundle, a warning appears because the Standard Warranty and Premium Support Package can't be in the same quote.

## Actions

Product Configurator supports different actions based on the rule scope of the configuration rule.

![Product Configuration Rule page with the Action picklist](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/prod_config/product_configuration_rule_action.png)

   
| Action | Description | Rule Scope | Example |
| --- | --- | --- | --- |
| Auto-Add | Automatically add a product to the bundle when the rule runs. | Bundle, Transaction | If a sales rep adds 5 laptops and the customer is a gold status customer, then automatically add a keyboard. |
| Auto-Remove | Automatically remove a product from the bundle when the rule runs. | Bundle, Transaction | If a sales rep selects a laptop with Refurbished as the type, then automatically remove the 1 Year Warranty product. |
| Disable Product | Disable the product from the user interface when the rule runs. | Bundle | If a sales rep selects a laptop with Basic as the configuration type, then disable the 1 Year Warranty product. |
| Disable Attribute Value | Disable one or more attribute values from the user interface when the rule runs. | Product, Bundle | If a sales rep selects a laptop with Basic as the configuration type, then disable the Wireless value for the Mouse attribute. |
| Exclude | Exclude a product along with its attributes and show a message to the user. | Bundle, Transaction | Sales reps can't select USB-C chargers when they select Micro-USB phones in a bundle. |
| Hide Product | Hide the product from the user interface when the rule runs. | Bundle | If a sales rep selects a laptop with Basic as the configuration type, then hide the 1-Year Warranty product. |
| Hide Attribute | Hide the attribute from the user interface when the rule runs. | Product, Bundle | If a sales rep selects a laptop with Basic as the configuration type, then hide the Storage attribute. |
| Hide Attribute Value | Hide one or more attribute values from the user interface when the rule runs. | Product, Bundle | If a sales rep selects a laptop with Basic as the configuration type, then hide the Wireless value for the Mouse attribute. |
| Require | Include a product along with its attributes and show a message to the user. | Bundle, Transaction | Sales reps user must select a specific ink cartridge when they select a specific printer as part of the printer bundle. |
| Set Attribute | Set one or more attributes of a product to the appropriate value. | Product, Bundle | If a sales rep selects a laptop with Advanced as the configuration type, then set the value of the Power Adapter attribute to 96 W. |
| Set Quantity | Set the quantity of a product to a certain numerical value. | Product, Bundle | If a sales rep selects a limited edition laptop, then automatically set the quantity of the product to 1. |
| Set Default Attribute | Set a default attribute for a product. | Product | If a sales rep selects a laptop, then select the 15-inch display by default in the display option group. Users can still choose the 13-inch or 17-inch display. |
| Set Default Attribute Value | Set a default value for a specific attribute of a product. | Bundle | If a sales rep selects a laptop bundle, then automatically set the RAM attribute to a default value of 16GB. |
| Set Default Product | Set a product within a bundle to be automatically included when the user adds the bundle. This configuration is useful to make sure that a preferred product is selected by default. | Bundle | If a sales rep selects a laptop pro bundle, then automatically include the Premium Support product in the bundle by default. |
| Validate | Validate whether a product and its attributes are correctly configured and show a message to the user. | Product, Bundle, Transaction | If a sales rep selects a laptop of brand Apex as part of a laptop bundle, then the docking station must be brand Vertex, and the headphones must be brand SoundPro. If the bundled product doesn't meet these criteria, then the user sees a validation error message. |

You eliminate fallout due to faulty product configurations when you use the validation, exclusion, and require rules. A perfect product configuration ensures accurate quotes and orders, and a smooth customer experience.

## Messages

When you set up configuration rules, you can also define the messages that your sales reps see when the rule runs. Your sales reps can use the messages to rectify product selections and significantly reduce the time to market of the product.

![Product Configuration Rule page with the Message section](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/prod_config/product_configuration_rule_message.png)