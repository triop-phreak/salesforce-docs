---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2226438d2d1a15ac213ddb565cd442fe18c7d60cde22162286c780aa4653bb57
title: Add the Initiate Sync Button
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/rev_large_tran_add_the_initiate_sync_button.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.rev_large_tran_add_the_initiate_sync_button.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 095814d1623a0f000049fcd2e8fb43335ffecfc9be6b17979f5079cadeceabfc
description: Add a button that lets reps flag a quote as ready to sync.
products:
  - Revenue Cloud
release: "264"
---
# Add the Initiate Sync Button

Add a button that lets reps flag a quote as ready to sync.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5" title="Your Revenue Cloud license determines the functional areas, solutions, and Billing features available in your Salesforce org.">the Revenue Cloud Growth license or the Revenue Cloud Advanced license</a>.</td></tr></tbody></table>

1. From Setup, in the Quick Find box, find and select **Revenue Settings**.
2. Turn on Asynchronous Processing for Quote to Opportunity Sync.
3. Open Object Manager and select **Quote**.
4. Select **List View Button Layout**.
5. Edit the layout and add **Initiate Sync** to the buttons available in the list view.
6. Save your changes.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)

Note The **Initiate Sync** button enables a syncing flag on the quote, which indicates the intended sync state, not active synchronization. To sync quotes and their related opportunities in the background, create the Sync Quote to Opportunity flow that calls the quote-to-opportunity invocable action.