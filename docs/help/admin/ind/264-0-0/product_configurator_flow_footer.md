---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6d0f4b338b24241ee4ad02709a755781e88e011a23ba424984a0794b2a204595
title: Footer
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/product_configurator_flow_footer.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.product_configurator_flow_footer.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 80562bfa256c80699e239e2c3d0f28d10d26f63b421b3fc898664c20fece05cc
description: Footer is the action bar at the bottom of Product Configurator. The component shows validation messages and action buttons. Footer publishes Lightning Message Service (LMS) events to Data Manager when users click these actions. Button visibility depends on context, such as nested product, preview mode, instant pricing, validation, and so on. Footer has no output properties and doesn’t listen to any events.
products:
  - Revenue Cloud
release: "264"
---
# Footer

Footer is the action bar at the bottom of Product Configurator. The component shows validation messages and action buttons. Footer publishes Lightning Message Service (LMS) events to Data Manager when users click these actions. Button visibility depends on context, such as nested product, preview mode, instant pricing, validation, and so on. Footer has no output properties and doesn’t listen to any events.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5" title="Your Revenue Cloud license determines the functional areas, solutions, and Billing features available in your Salesforce org.">the Revenue Cloud Growth license or the Revenue Cloud Advanced license</a></td></tr></tbody></table>

## Footer Responsibilities

- Show buttons including Cancel, Save & Exit, Done, Update Prices, and Validate Product based on context
- Show validation alerts, warnings, and error messages from Product Configurator
- Adjust button labels and variants based on navigation depth. For example, the Done button and the Save & Exit button labels change from one to the other depending on context
- Publish LMS events for navigation, pricing, validation, and preview to Data Manager when a user clicks an action
- Prompt the user for confirmation to cancel an action and close Product Configurator
- Show Close button instead of Save & Exit button in preview mode

## Footer API Name

S01\_Actions

## Input Properties

Footer accepts data from parent or flow component properties, set by users.

   
| **Property** | **Type** | **Required** | **Description** |
| --- | --- | --- | --- |
| navigationRoute | Array | No | Current navigation path |
| isClassContext (True when the record being previewed is a product classification (not a regular product) | Boolean | No | Whether the record is a product classification in preview mode. |
| isApiInProgress | Boolean | No | Whether an API call is in progress. Locks the component while the call runs. |
| isNonBlockingEnabled | Boolean | No | Whether non-blocking mode is enabled. |
| isDesignTime (General preview mode. True when any product or product classification is viewed in preview, for example, from App Builder or record page preview.) | Boolean | No | Whether the product or product classification is in preview mode. |
| isInstantPricingEnabled | Boolean | No | Whether instant pricing is enabled. If false, the Update Prices button is shown. |
| isInstantPricingToggleEnabled | Boolean | No | Whether the instant pricing toggle is shown. |
| isProductValidationEnabled | Boolean | No | Whether product validation is enabled. |
| messages | Array | No | Validation messages (alerts, warnings, errors) from the configurator. |

## Types of Events Footer Fires

Footer fires the LMS events shown in this table.

  
| **Event Action** | **When is it Fired** | **Purpose** |
| --- | --- | --- |
| navigate (type: done) | User clicks Done | Navigate up one level |
| navigate (type: cancel) | User confirms cancel | Close configurator without saving |
| navigate (type: save\_and\_exit) | User clicks Save & Exit | Save configuration and exit |
| updatePrices | User clicks Update Prices | Manually trigger pricing |
| validateProduct | User clicks Validate Product | Manually trigger validation |
| closePreview | User clicks Close in preview mode | Close preview window |