---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a18c10cf68ab1df792827d7b01db204637f92b265ca53913334ab378495e6382
title: Limitations for Classic Cart APIs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cpq_limitations_for_classic_cart_apis.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cpq_limitations_for_classic_cart_apis.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4b7df1bff1aac586ed42fa49b203c4ba014a277a642025af94b0a57b3d9129b8
description: The limits listed here are observed test results based on the specific data shapes shared, not hard system limits. Because performance fluctuates based on your product model, rule complexity, data volume, and overall system load, the same operations may behave differently in your environment. Use these values as baseline guidelines rather than a promise of guaranteed throughput in all circumstances.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Limitations for Classic Cart APIs

The limits listed here are observed test results based on the specific data shapes shared, not hard system limits. Because performance fluctuates based on your product model, rule complexity, data volume, and overall system load, the same operations may behave differently in your environment. Use these values as baseline guidelines rather than a promise of guaranteed throughput in all circumstances.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Edition.</td></tr></tbody></table>

This table gives the API call to Add, Update, or Submit Item to Cart. This implementation works essentially for heap size below 6 MB.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:20%"> <col style="width:20%"> <col style="width:20%"> <col style="width:20%"> <col style="width:20%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Number of Line Items in Product Bundle</td><td class="slds-cell-wrap" style="vertical-align:top;">Number of Product Configuration Rules</td><td class="slds-cell-wrap" style="vertical-align:top;">Number of Advanced Rules</td><td class="slds-cell-wrap" style="vertical-align:top;">Number of General Attributes</td><td class="slds-cell-wrap" style="vertical-align:top;">Number of Picklist Attributes</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">5</td><td class="slds-cell-wrap" style="vertical-align:top;">5</td><td class="slds-cell-wrap" style="vertical-align:top;">10</td><td class="slds-cell-wrap" style="vertical-align:top;">225</td><td class="slds-cell-wrap" style="vertical-align:top;">150</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">5</td><td class="slds-cell-wrap" style="vertical-align:top;">75</td><td class="slds-cell-wrap" style="vertical-align:top;">125</td><td class="slds-cell-wrap" style="vertical-align:top;">60</td><td class="slds-cell-wrap" style="vertical-align:top;">40</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">10</td><td class="slds-cell-wrap" style="vertical-align:top;">10</td><td class="slds-cell-wrap" style="vertical-align:top;">20</td><td class="slds-cell-wrap" style="vertical-align:top;">450</td><td class="slds-cell-wrap" style="vertical-align:top;">300</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">10</td><td class="slds-cell-wrap" style="vertical-align:top;">100</td><td class="slds-cell-wrap" style="vertical-align:top;">200</td><td class="slds-cell-wrap" style="vertical-align:top;">120</td><td class="slds-cell-wrap" style="vertical-align:top;">80</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">20</td><td class="slds-cell-wrap" style="vertical-align:top;">20</td><td class="slds-cell-wrap" style="vertical-align:top;">40</td><td class="slds-cell-wrap" style="vertical-align:top;">600</td><td class="slds-cell-wrap" style="vertical-align:top;">400</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">20</td><td class="slds-cell-wrap" style="vertical-align:top;">120</td><td class="slds-cell-wrap" style="vertical-align:top;">280</td><td class="slds-cell-wrap" style="vertical-align:top;">240</td><td class="slds-cell-wrap" style="vertical-align:top;">160</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">40</td><td class="slds-cell-wrap" style="vertical-align:top;">120</td><td class="slds-cell-wrap" style="vertical-align:top;">280</td><td class="slds-cell-wrap" style="vertical-align:top;">480</td><td class="slds-cell-wrap" style="vertical-align:top;">320</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">80</td><td class="slds-cell-wrap" style="vertical-align:top;">0</td><td class="slds-cell-wrap" style="vertical-align:top;">0</td><td class="slds-cell-wrap" style="vertical-align:top;">640</td><td class="slds-cell-wrap" style="vertical-align:top;">0</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">91</td><td class="slds-cell-wrap" style="vertical-align:top;">15</td><td class="slds-cell-wrap" style="vertical-align:top;">5</td><td class="slds-cell-wrap" style="vertical-align:top;">450</td><td class="slds-cell-wrap" style="vertical-align:top;">0</td></tr></tbody></table>

When the number of bundles is one and the depth of the bundle is three. (applies only to the first column).

When the line items are equally distributed.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)

Note The limits listed above aren’t hard limits. Salesforce tests CPQ to a higher level of throughput to make sure that unexpected high peaks are handled gracefully by the service. Your product model, number of pricing rules, number of compatibility rules, number of configuration rules, number of promotions, load, performance, and other system issues can prevent some limits from being reached. Stated limits are not a promise that the specified throughput is available in all circumstances.

Heap is never the only binding constraint for Classic Cart. The primary limiting factors remain CPU time and the 100 KB Platform Cache limit, resulting in no change to the current limit.

For optimum performance, make sure that the total bundle size is less than 60. A bundle size is determined by a combination of the number of line items, the depth of items, and the number of attributes per line item. Example configurations of the bundle (see also the "API Call: Add Item to Cart" table preceding, which includes the 40, 80 and 91 OLI rows):

- Number of bundle: 1
- Depth: 3 child items
- Total number of rules and total number of attributes are equally distributed between OLIs.