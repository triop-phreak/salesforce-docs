---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c8126e3048854e81c8ffa295c7184f3fb45ead619f034bfcc0805c7a3d98cc30
title: Share Trending Dashboards
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_trend_share.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_trend_share.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ccbafd209d85580afce57ef27cea730c5ed344b40e70bd78945b1a39a718e41c
description: You can share a trended dashboard just as you can with any CRM Analytics dashboard.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Share Trending Dashboards

You can share a trended dashboard just as you can with any CRM Analytics dashboard.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d50502e36">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d50502e36 ">To trend reports in CRM Analytics:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d50502e36 ">
              <p>Use CRM Analytics OR Use CRM Analytics Templated Apps</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Trend Report Data in
                CRM Analytics</p>
            </td>

          </tr>
        </tbody>
      </table>

You can share a trending dashboard just as you share any dashboard. You can post an image of it to a feed, or download and share an image. You can also embed your trending CRM Analytics dashboard as you would any other dashboard.

To share the dashboard directly using its URL, first share the trending dashboard’s underlying snapshots dataset by saving it to a CRM Analytics app that your target audience can access.

![share a trended dataset in CRM Analytics](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_trend_share_dataset2.png)

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_important.png)

Important

Sharing the trending CRM Analytics dashboard or the underlying dataset could expose data to users who normally would not have access to that data.

It is possible to share trending CRM Analytics dashboards with users who would normally be prevented from seeing data based on security settings. If you save a trending dashboard to any app that is not My Private App, then anyone with access to that app (and the underlying dataset) can view all data in that CRM Analytics dashboard regardless of any sharing restrictions or field-level security that has been set.