---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 410bdcc8a5c4c6e9fd49309b0d8ead520fa0563a57e2d7c8d4e1a5543a502d13
title: Pricing Action Parameters
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/pricing_pricing_action_parameters.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.pricing_pricing_action_parameters.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 528ffd103793587fdd538626e36ae4bc819bc242c8d9557e4d76b8815b5d8ef4
description: To calculate the price of products directly from any object’s record page, use the Calculate Price button. All pricing actions are associated with a context definition and a pricing procedure so that the pricing data that is processed during the pricing process is stored directly in the Salesforce object.
products:
  - Revenue Cloud
release: "264"
---
# Pricing Action Parameters

To calculate the price of products directly from any object’s record page, use the Calculate Price button. All pricing actions are associated with a context definition and a pricing procedure so that the pricing data that is processed during the pricing process is stored directly in the Salesforce object.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5" title="Your Revenue Cloud license determines the functional areas, solutions, and Billing features available in your Salesforce org.">the Revenue Cloud Growth license or the Revenue Cloud Advanced license</a>.</td></tr></tbody></table>

There are two types of pricing action buttons.

- Standard Pricing Action button: Configure objects such as Quote, Order, Contract, Case, and Opportunity to show the pricing action button on their record page by editing their page layout.
- Custom Pricing Action button: Add the pricing action button as a Lightning component by editing the page directly from the object’s record page.

- **[Get Ready to Create Pricing Actions](https://help.salesforce.com/s/articleView?id=ind.pricing_get_ready_to_create_pricing_actions.htm&release=264.0.0&type=5)**  
    Before you create pricing actions, complete these prerequisites.
- **[Standard Pricing Actions](https://help.salesforce.com/s/articleView?id=ind.pricing_standard_pricing_actions.htm&release=264.0.0&type=5)**  
    To view the pricing action button on the object’s record page, edit the page layout of the object.
- **[Update Quote and Order Actions After Pricing Procedure Changes](https://help.salesforce.com/s/articleView?id=ind.qocal_amend_line_items_pricing_procedure.htm&release=264.0.0&type=5)**  
    Actions don't update when a pricing procedure changes an amended line item's sales price. Use a post-pricing Apex class to update the actions.
- **[Customize the Pricing Action Button by Using Lightning Components](https://help.salesforce.com/s/articleView?id=ind.pricing_configure_pricing_action_button_using_LWC.htm&release=264.0.0&type=5)**  
    Add the Pricing Calculation standard Lightning component to object record pages to make custom pricing actions available across your org and calculate the price of a product directly from the record page.