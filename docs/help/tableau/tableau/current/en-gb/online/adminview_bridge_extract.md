---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a9e71f2ea2620713e1d249afe460e3be8a54f60006128297193a7833cfff1d44
title: Bridge Extracts
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/online/adminview_bridge_extract.md
canonical_url: https://help.tableau.com/current/online/en-gb/adminview_bridge_extract.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8df84fc960f24d50175b8e84021c872f4bf06d6f3e4f55a9222d212b00542318
description: Use the Bridge Extracts view to monitor 30 days of extract refresh activity by Tableau Bridge clients.
products:
  - Tableau Cloud
---
[Skip to main content](#main-content)

# Bridge Extracts

The Bridge Extracts admin view captures the last 30-days' worth of refresh activity by Tableau Bridge.

![A line chart displays extract refreshes over time, accompanied by a second chart depicting the number of extract failures by reason.](/tableau/current/en-gb/online/en-gb/Img/adminview_bridge_extracts.png)

This pre-built admin view can help answer the following questions the site admin might have about refreshes performed by one or all of the Bridge clients registered to the site:

- **Error rate:** How often are refreshes succeeding and failing? If refreshes are failing, why?
- **Requests made:** How many refreshes are scheduled?
- **Time-elapsed:** How long are refreshes taking?
- **Saturation:** How busy is each client?

You can filter the view by the client name, when the extract data source was created, the extract data source name and the duration of the refresh.

### Notes about this view

- If you don't see any data in the admin view, verify that you have a Bridge client associated with your site. Alternatively, change the value for the "Extract created" filter in the upper-right corner of the view.
- If you don't see the duration-based data that you expect in the view, clear the "Avg. Duration of refresh (seconds)" filter by clicking the Show All Values (![A filter icon with a red X mark.](/tableau/current/en-gb/online/en-gb/Img/adminview_show_all_values.png)) icon.
- In the "Common extract refresh failures" table, hover over each bar to see the error and the error details. If there's more than one data source associated with the error, an asterisk (\*) shows instead.
- In some cases, data on the _Bridge Tasks for Extracts_ view is missing or incomplete. This is because the view doesn’t include certain jobs, such as cancelled or failed jobs. Use _Background Tasks for Extracts_ to view extract-specific tasks.