---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b3880724eca8bbea2f71abeda26789af91cd3ca1758dc321f3258dcd66800ca3
title: Understand Pricing Elements
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/pricing_understand_pricing_elements.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.pricing_understand_pricing_elements.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0caba62d3d4a770688029261acf347e3edf10e27c544b0659479c5864875e275
description: Pricing elements are the primary components that make up a pricing procedure in Salesforce Pricing within Revenue Cloud. They are the building blocks, where each element represents a step in the calculation of a product's final price. Understanding pricing elements is essential for successfully defining and calculating product prices and creating customized pricing strategies.
products:
  - Revenue Cloud
release: "264"
---
# Understand Pricing Elements

Pricing elements are the primary components that make up a pricing procedure in Salesforce Pricing within Revenue Cloud. They are the building blocks, where each element represents a step in the calculation of a product's final price. Understanding pricing elements is essential for successfully defining and calculating product prices and creating customized pricing strategies.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5" title="Your Revenue Cloud license determines the functional areas, solutions, and Billing features available in your Salesforce org.">the Revenue Cloud Growth license or the Revenue Cloud Advanced license</a>.</td></tr></tbody></table>

![Pricing Elements](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/pricing/pricing_pricing_elements.png)

A new pricing procedure starts as a blank canvas, and each pricing element added forms a step in the procedure. These elements contain variables crucial for defining and calculating product prices. These variables are mapped to context tags, which are dynamic placeholders that facilitate data transfer between the pricing elements and the overall pricing procedure.

Essentially, pricing procedures are created by combining various pricing elements, with each element performing a specific calculation or adjustment. The culmination of these calculations and adjustments applied to the list price results in the net unit price. Salesforce Revenue Cloud leverages these pricing elements to enable flexible pricing models.