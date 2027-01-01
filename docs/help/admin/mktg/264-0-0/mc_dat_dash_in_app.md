---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1f34db5d0a76a4319c3f16807019ca28464686875308a6a4f8f8ac5b9e1cb804
title: In-App Deliveries Dashboard
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_dat_dash_in_app.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_dat_dash_in_app.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 53d5d85436209ff458bdd9974e1e05eb3bd7bec153635f7b7b80674db96f54a1
description: View your in-app delivery data including unique sends, message deliveries, device displays, and display rate. Get breakdowns by day of the week, mobile operating system, and mobile app.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# In-App Deliveries Dashboard

View your in-app delivery data including unique sends, message deliveries, device displays, and display rate. Get breakdowns by day of the week, mobile operating system, and mobile app.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Intelligence Reports and Intelligence Reports Advanced</td></tr></tbody></table>

You can filter the in-app deliveries dashboard by:

- Send date
- Business unit
- Campaign
- Mobile OS
- Mobile app

After you select the filters, click **Apply**.

The in-app deliveries dashboard contains these sections:

- **Delivery KPIs**—Top KPIs for message deliveries within the filtered time period. These KPIs include:
    - **Unique Sends** —The unique sum of sends that were successfully rendered.
    - **Device Deliveries**—The number of downloads by devices.
    - **Device Displays** —The total in-app displays per device.
    - **Device Display Rate**—The device display rate. Calculation: (Device Displays / Device Deliveries).
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_data_management_and_analytics-264-0-0-production-enus/7988f60d-cd94-4b42-8836-dc11773564b5/images/icon_note.png)
        
        Note Each section shows how the measurement performed in the previous period and whether it increased or decreased. You can define the compare to period with the send date filter.
- **Delivery Timeline**—Displays the selected measurements over a timeline. You can also select the granularity that you want to filter the graph by, for example, unique sends.
- **Breakdowns**—This section shows an analysis of the selected measurement.
    - **By Day of the Week**—A table that shows how the selected measurement performed each day of the week. This table can help you determine the best day to optimize your push notifications.
    - **By Mobile OS**—A bar graph that shows the selected measurement divided by the mobile operating system.
    - **By Mobile App**—A table that shows how each measurement performed per mobile app.
- **Send Details**—A table of your top-100 in-app messages within the defined time frame, according to the selected measurement.