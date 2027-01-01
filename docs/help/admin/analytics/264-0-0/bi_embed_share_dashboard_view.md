---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dcd08425280462431125a6169b800d2aeca5fde5f4b94538007af54c9f4d888c
title: Share an Embedded Dashboard View
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_embed_share_dashboard_view.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_embed_share_dashboard_view.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0ee69d432e7ba89133e9e9a427054baf31ed64d73289e93e1e0dffc572b102ea
description: Copy and share the link of an embedded CRM Analytics dashboard, including applied filters, the active dashboard page, and widget selections.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Share an Embedded Dashboard View

Copy and share the link of an embedded CRM Analytics dashboard, including applied filters, the active dashboard page, and widget selections.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Professional, Enterprise, Performance, Unlimited, and Developer Editions</td></tr></tbody></table>

This feature works for dashboards embedded in Lightning pages and in Experience Cloud sites. When recipients open the link, they go to the same Lightning page or Experience Cloud page, with the dashboard in the same state, not in Analytics Studio.

Turn on the Share icon ![Share icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_explorer_share_icon.png) for the embedded dashboard. For details, see [Embed Dashboards in Lightning Pages](https://help.salesforce.com/s/articleView?id=analytics.bi_embed_lightning.htm&release=264.0.0&type=5 "Add LWC or Aura CRM Analytics dashboards to Lightning home pages, record pages, and app home pages to provide interactive visualizations of your data. Users can drill down and explore the dashboard within a Lightning page.") and [Use Experience Builder to Embed CRM Analytics Dashboards in Experience Cloud Sites](https://help.salesforce.com/s/articleView?id=analytics.bi_embed_community_builder.htm&release=264.0.0&type=5 "Add analytics via the CRM Analytics Dashboard component available in Experience Builder–based templates.").

1. In the embedded dashboard header, click the **Share** icon.
    
    ![Share icon in the header of an embedded CRM Analytics dashboard](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_embed_share_url_share_icon.png)
2. Click the **Get URL** tab.
3. Click **Copy Link**.
    
    ![Get URL tab in the Share dialog with the Copy Link button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_embed_share_url_get_url_tab.png)
4. Paste the link into an email or chat message.

When recipients open the link, the page loads with the same filters, dashboard page, and widget selections.

- Recipients without dashboard access see an access-denied message.
- A List Selector value is restored only if it’s in the selector’s initial query results, which are limited to 2,000 records. If the value isn’t in those results, the dashboard opens without that selection. To keep the value available, increase the query limit or refine the selector’s query, and then copy the link again.
- If a link can’t be applied, such as when the dashboard has changed after you copied the link or a selected value is no longer available, the dashboard opens in its default state.