---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a7914b9529a0ba30b812140ff83b535a000f0f7deb328209c40ea823c5c906bc
title: Price Tracking Actions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/pricing_price_tracking_actions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.pricing_price_tracking_actions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3db0c0e9aff4262fd6b255691682f0d53ab879cc698eece8b53b222a541675a3
description: The price tracking element performs actions to help you fetch and record your product’s price range. Based on your business needs you can perform the required action using a pricing procedure.
products:
  - Revenue Cloud
release: "264"
---
# Price Tracking Actions

The price tracking element performs actions to help you fetch and record your product’s price range. Based on your business needs you can perform the required action using a pricing procedure.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5" title="Your Revenue Cloud license determines the functional areas, solutions, and Billing features available in your Salesforce org.">the Revenue Cloud Growth license or the Revenue Cloud Advanced license</a>.</td></tr></tbody></table>

 
| Action Type | Description |
| --- | --- |
| Get | This action type fetches the price of the product during a transaction. |
| Save | This action type saves the price of a product during a transaction that can be used as an input variable in the pricing procedure. |
| Save & Get | This action type fetches and saves the current recorded price of the product, as configured. |

To run the Get action type again, you must manually refresh the decision table.

- **[Ensure Price Transparency Using the Price Tracking Element](https://help.salesforce.com/s/articleView?id=ind.pricing_ensure_price_transparency_using_the_price_tracking_element.htm&release=264.0.0&type=5)**  
    Verify if your product prices are tracked, monitored, and captured using the Price Tracking element.