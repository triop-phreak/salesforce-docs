---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c1d6945d8c4784671ce590cafd96ac8ecf55585dd2c383f1a6cc0810ee6f7a89
title: Rating Discovery Procedures
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/rm_rating_discovery_procedures.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.rm_rating_discovery_procedures.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 481c10087f18e682e2d5a7ae963786a74de5e03bcfe62b28755984e224e5e579
description: Rating discovery procedures fetch the binding objects, rate cards, rate card entries, and rate adjustments associated with multiple sellable products and usage resources related to a price book. Use the retrieved rate information to provide quotes for usage-based products to customers by using Quote and Order Capture and Asset Lifecycle.
products:
  - Revenue Cloud
release: "264"
---
# Rating Discovery Procedures

Rating discovery procedures fetch the binding objects, rate cards, rate card entries, and rate adjustments associated with multiple sellable products and usage resources related to a price book. Use the retrieved rate information to provide quotes for usage-based products to customers by using Quote and Order Capture and Asset Lifecycle.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;type=5&amp;language=en_US" target="_blank">the Revenue Cloud Advanced license</a></td></tr></tbody></table>

Rating discovery procedure uses the predefined context definition called RatingDiscoveryContext that is used to map the Rate Management objects, such as Rate Card, Rate Card Entries, and Rate Adjustment by Tier. However, if you want to customize parts of this context definition for reuse, extend or clone it and make modifications. See [Context Definitions](https://help.salesforce.com/s/articleView?id=ind.context_service_context_definitions.htm&type=5&language=en_US).

Use these lookup tables for the rating discovery procedure:

- Binding Object Rate Adjustment Resolution Entries
- Binding Object Rate Card Entry Resolution Entries
- Pricebook Rate Card Entries
- Rate Card Entry Resolution Entries 2
- Rate Adjustment by Tier Resolution Entries
- Rate Adjustment by Attribute Resolution Entries

- **[Clone the Default Rating Discovery Procedure](https://help.salesforce.com/s/articleView?id=ind.rm_clone_the_default_rating_discovery_procedure.htm&release=264.0.0&type=5)**  
    Clone the predefined rating discovery procedure available with Rate Management and customize it. You can also build a custom rating discovery procedure to meet your business’s unique needs.
- **[Configure Your Rating Discovery Procedure](https://help.salesforce.com/s/articleView?id=ind.rm_configure_your_rating_discovery_procedure.htm&release=264.0.0&type=5)**  
    To retrieve rate cards, rate card entries, and related adjustments based on the filter criteria for the context input, use Rating discovery procedures.
- **[Elements in a Rating Discovery Procedure](https://help.salesforce.com/s/articleView?id=ind.rm_rating_discovery_procedure_elements.htm&release=264.0.0&type=5)**  
    Use Rating Discovery Procedure to get rates for your usage resource based on the specified Binding Object ID or Pricebook ID.