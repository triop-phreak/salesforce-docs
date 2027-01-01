---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 09ac596dbcad13b54ed8df746c11a961db9b878e4044750c5ca9b0c3125eaa83
title: Extend the Sales Transaction Context
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/rev_large_tran_extend_the_sales_transaction_context.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.rev_large_tran_extend_the_sales_transaction_context.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ca81d30a09148985ecc2b6efab56e44b4cddcb7b50e672171bcb660c0b8c8c2e
description: Add custom fields to the Sales Transaction Context so they're available in the Sales Transaction Line Editor.
products:
  - Revenue Cloud
release: "264"
---
# Extend the Sales Transaction Context

Add custom fields to the Sales Transaction Context so they're available in the Sales Transaction Line Editor.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5" title="Your Revenue Cloud license determines the functional areas, solutions, and Billing features available in your Salesforce org.">the Revenue Cloud Advanced license or the Revenue Cloud Billing license</a>.</td></tr></tbody></table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_important.png)

Important You can't have multiple instances of the Sales Transaction Line Editor on the quote or order page once context reuse is on. To view more fields than fit in a single editor, add those fields to the side panel instead.

1. From Setup, in the Quick Find box, enter Context Service, and then select **Context Definitions**.
2. Open an existing Sales Transaction Context to auto-sync and include the new fields. If auto-sync fails, inspect the context definition to verify the new fields are present. Manually extend the Sales Transaction Context if they're missing.
3. Use the Sales Transaction Line Editor instead of the Transaction Line Editor to access the new fields.