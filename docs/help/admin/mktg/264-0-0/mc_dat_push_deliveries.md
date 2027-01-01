---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3e6d877b8b7815ca7ae943168c452bff553a19b36e75e894a8968e43d753b5fc
title: Push Deliveries Dashboard
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_dat_push_deliveries.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_dat_push_deliveries.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ed3759978f6104e3ae03e5ce3f827459b1e9a57d2793db05d0e4d5bd2c615c3a
description: View your push notification delivery data and timelines. Get breakdowns by day of the week, mobile OS, and mobile app.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Push Deliveries Dashboard

View your push notification delivery data and timelines. Get breakdowns by day of the week, mobile OS, and mobile app.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Intelligence Reports and Intelligence Reports Advanced</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_data_management_and_analytics-264-0-0-production-enus/7988f60d-cd94-4b42-8836-dc11773564b5/images/icon_note.png)

Note This dashboard includes push notification sends. It doesn’t include inbox or in-app sends.

You can filter the push deliveries dashboard by:

- Send date
- Business unit
- Campaign
- Mobile OS
- Mobile app

After you select the filters, click **Apply**.

The push deliveries dashboard contains these sections:

- **Delivery KPIs** — Top three KPIs for email deliveries within the filtered time period. These KPIs include:
    
    - **Sends** — Total number of messages sent from Marketing Cloud Engagement to Apple or Google.
    - **Deliveries** — Total number of messages accepted by Apple or Google.
    - **Bounce Rate** — Percentage of messages rejected by Apple or Google. Calculation: (Bounces) / (Sends).
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_data_management_and_analytics-264-0-0-production-enus/7988f60d-cd94-4b42-8836-dc11773564b5/images/icon_note.png)
    
    Note Each section shows how the measurement performed in the previous period and whether it increased or decreased. You can define the **compare to period** with the send date filter.
- **Delivery Timeline** — Displays the selected measurements over a timeline. You can also select the granularity that you want to filter the graph by, for example, sends.
- **Breakdowns** — This section shows an analysis of the selected measurement.
    - **By Day of the Week** — A table that shows how the selected measurement performed each day of the week. This table can help you determine the best day to optimize your push notifications.
    - **By Mobile OS**— A bar graph that shows the selected measurement divided by the mobile operating system.
    - **By Mobile App** – A table that shows how each measurement performed per mobile app.
- **Audience Details** — A table that displays your audience details according to type, sends, deliveries and bounce rate. Audience Name refers to the name of the audience. Audience Type refers to a list or data extension.
- **Send Details** — A table of your top-100 push notifications sent within the defined time frame, according to the selected measurement.