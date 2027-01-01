---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 236bf3edca56474f3a881cef923daf485c8225c5a399264e8402a716662f4cdd
title: Map Context Tags
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/pricing_map_context_tags_in_pricing_procedures.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.pricing_map_context_tags_in_pricing_procedures.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 765f8eb37d6abf034a9955f540f4af6c25b7662c98a2ce220e05baf2c3c05613
description: Simplify context tag mapping by using pricing elements to streamline variable mapping, ensuring accurate and straightforward pricing configurations.
products:
  - Revenue Cloud
release: "264"
---
# Map Context Tags

Simplify context tag mapping by using pricing elements to streamline variable mapping, ensuring accurate and straightforward pricing configurations.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5" title="Your Revenue Cloud license determines the functional areas, solutions, and Billing features available in your Salesforce org.">the Revenue Cloud Growth license or the Revenue Cloud Advanced license</a>.</td></tr></tbody></table>

Context tags connect pricing procedure variables to fields in your context definition. Without these mappings, the pricing procedure can't read input data from the transaction or write calculated values back to it.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_important.png)

Important When price waterfall is enabled in your pricing settings, you must map the price\_water\_fall context tag in both the Pricing Setting and Map Line Item elements. If the Map Line Item element doesn't include this mapping, you receive the error: "Specify a context tag for the Price Waterfall variable in the Map Line Item element when price waterfall is enabled and setup in the Pricing Settings element."

Two pricing elements handle context tag mapping.

- **[Use Advanced Transaction Detail Line Pricing to Map Custom Fields](https://help.salesforce.com/s/articleView?id=ind.qocal_advanced_detail_line_pricing_for_custom_and_derived_products.htm&release=264.0.0&type=5)**  
    Users can update custom fields on sales transaction items or sales transaction item details through pricing procedures by using the Advanced Detail Line Pricing feature. With this feature, users no longer need to use custom triggers or flows to update those fields. This feature is useful for amendment, renewal, and cancellation use cases.
- **[Pricing Setting](https://help.salesforce.com/s/articleView?id=ind.pricing_pricing_setting.htm&release=264.0.0&type=5)**  
    The Pricing Setting element serves as the initial element for any pricing procedure. They're used to map common variables in a pricing procedure to context tags.
- **[Map Line Item](https://help.salesforce.com/s/articleView?id=ind.pricing_map_line_item_element.htm&release=264.0.0&type=5)**  
    The Map Line Item element is used for precise mapping of variables. It maps variables at the main line item level and sub-line item levels, which are created when multiple transactions occur on the same line item within different pricing elements.