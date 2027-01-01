---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ea9580660ab489a7d36ef894cc8824db7c623dcd9e55944af4a1abac27c6c752
title: Transaction Management Limits
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/qocal_limits.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.qocal_limits.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cee66ed99778e100112ddf4ba243d6de1d983e73a063eed38b23d9817e93bad1
description: Review the record, attribute, and bundle limits for Transaction Management to make sure that your quotes and orders remain within supported thresholds. Understanding these technical specifics helps you optimize performance and avoid process timeouts during asset lifecycle operations.
products:
  - Revenue Cloud
release: "264"
---
# Transaction Management Limits

Review the record, attribute, and bundle limits for Transaction Management to make sure that your quotes and orders remain within supported thresholds. Understanding these technical specifics helps you optimize performance and avoid process timeouts during asset lifecycle operations.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud where Transaction Management is enabled</td></tr></tbody></table>

## Record and Attribute Limits

Transaction Management enforces limits on the number of line items and related records to maintain system stability.

 
| Object | Limit |
| --- | --- |
| Quote Line Items | Up to 1,000 per quote |
|   | Up to 10-MB limit when importing quote lines by using a CSV import. If you receive a RESPONSE\_SIZE\_LIMIT\_EXCEEDED error, the file is too large. Create smaller files and try again |
| Order Products | Up to 1,000 per order |
| Total Quote Records | Up to 5,000 total records per quote, including related records like relationships, attributes, related objects, tax items, and price adjustments |
| Quote Line Item Attributes | Up to 3,000 per quote |
| Order Line Item Attributes | Up to 3,000 per order |

## Asset Lifecycle Flow Limits

Standard flow timeouts impact the creation of amendment, renewal, and cancellation (ARC) quotes when they use the UI.

- The UI supports creating ARC quotes with up to 300 lines.
- Update quotes to 1,000 lines by using Asset Lifecycle Standard Invocable Actions or the Add Assets button in the Quote Viewer.

## Bundle and Apex Performance Recommendations

- Bundle Size: A bundle includes up to 200 lines, including the root product. This size means a single quote line item or order line item for a bundle supports up to 199 associated child items.
- Apex Optimization: Synchronous custom Apex code consumes significant resources and triggers governor limits. Use Asynchronous Apex to optimize performance.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_important.png)

Important To raise these limits when possible, contact Salesforce Customer Support.