---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7eeceb2586a8df6a2e986643361b35002deb4d3618946bb9d917080e271b3996
title: Enable Tableau Next Auditing (Beta)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/tua_admin_enable_auditing.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.tua_admin_enable_auditing.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 41e02ea12298aaf14692a47afd383e5a04e0b5cde5015dae945b187077e15d6c
description: Track and analyze user interactions with Tableau Next Auditing. Turn on Auditing to collect interaction events in the AnalyticsUserActivityEvent object.
products:
  - Tableau Next
release: "264"
---
# Enable Tableau Next Auditing (Beta)

Track and analyze user interactions with Tableau Next Auditing. Turn on Auditing to collect interaction events in the AnalyticsUserActivityEvent object.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=analytics.tua_editions.htm&amp;language=en_US" target="_blank">View supported editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d56039e56">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d56039e56 ">To enable Tableau Next Auditing:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d56039e56 "><span>Tableau Unmetered Admin or Tableau Next Admin</span> permission set</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/images/icon_note.png)

Note Tableau Next Auditing contains pilot or beta services that are subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/agreements/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/?_ga=2.247987783.1372150065.1709219475-629000709.1639001992). Use of these pilot or beta services is at the Customer's sole discretion.

To enable Tableau Next Auditing, follow these steps.

1. In Tableau Next, click **Administration**, and then click **Settings**.
2. Under General Settings, click **Tableau Next Features**.
3. Turn on **Tableau Next Auditing (Beta)**.

- **[About Tableau Next Auditing (Beta)](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_auditing_about.htm&release=264.0.0&type=5)**  
    Learn how to view auditing data in Tableau Next, which attributes are collected in the AnalyticsUserActivityEvent object, and considerations for using Tableau Next Auditing.