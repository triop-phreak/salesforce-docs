---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2117a948560ab6113ef10464ecf224d189ce540acfca49c396bb22c08d11c4ed
title: Stop Trending Salesforce Reports
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_trend_stop.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_trend_stop.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4660fcf9bcd60e9cb257501a79190d605b25739f89dadd4ca21261069763d95f
description: The number of reports you can trend is limited. To remain under the limit so you can trend other reports, stop trending reports that are no longer needed.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Stop Trending Salesforce Reports

The number of reports you can trend is limited. To remain under the limit so you can trend other reports, stop trending reports that are no longer needed.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d64943e36">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d64943e36 ">To trend reports in CRM Analytics:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d64943e36 ">
              <p>Use CRM Analytics OR Use CRM Analytics Templated Apps</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Trend Report
                Data in CRM Analytics</p>
            </td>

          </tr>
        </tbody>
      </table>

To stop trending from CRM Analytics, open the trending dataset by choosing to edit it, then click **Stop Trending**.

![stop trending a report in Analytics](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_trend_stop_wave2.png)

To stop trending from Lightning Experience, go to the trending report and open the menu next to **View Trend** and choose **Stop Trending**.

![stop trending a report in Lightning Experience](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_trend_stop_sfx.png)

To stop trending from classic Salesforce, go to the trending report and click **View Trend** on the report to open a dialog, then click **Stop Trending**.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_note.png)

Note If you stop trending, you cannot restart where the trending left off (there is no pause button). Trending the same report again creates a new dataset and a new trending dashboard.