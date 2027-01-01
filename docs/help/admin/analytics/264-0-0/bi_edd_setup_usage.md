---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3ff0f4b4543c0304badaaaa48943c12489ea567ab1a763935d001f42d2c333dc
title: View Usage Statistics for Einstein Discovery
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_edd_setup_usage.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_edd_setup_usage.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5bbc14ec4bfca7584587be466a2d5212b7d816cfaf54068f4214007b8c6b280c
description: Einstein Discovery monitors usage statistics in real time. You can view the usage statistics in your org.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# View Usage Statistics for Einstein Discovery

Einstein Discovery monitors usage statistics in real time. You can view the usage statistics in your org.

### Required Editions

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_note.png)

Note Einstein Discovery stories are now models. We wish we could snap our fingers to update the name everywhere, but you can expect to see the previous name in a few places until we replace it.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d18351e27">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d18351e27 ">To view Einstein Discovery usage statistics:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d18351e27 ">Manage Einstein Discovery</td>
          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Discovery.
2. Under Einstein Discovery and Einstein Discovery in Reports, select **Usage**.
    
    Times and dates are based on your org’s default time zone.
    
     
    | Statistic | Description |
    | --- | --- |
    | Number of predictions run today | Total number of predictions run in your org in a rolling 24-hour period. This metric applies to predictions using Automated Prediction Writeback. |
    | Number of model versions created today | Total number of all models created in your org since 12:00 AM. |
    | Number of model versions currently being created | Total number of model versions that are being created in your org. |
    | Number of prediction API calls run today | Total number of predictions run in your org in a rolling 24-hour period. This metric applies to on-demand predictions, including requests from Einstein Prediction Service, Apex, Flow Builder, and Lightning Components. |
    | Number of model versions created this month | Total number of all models created in your org since 12:00 AM on the first day of the current month. |

#### See Also

- [Einstein Discovery Capacities and Requirements](https://help.salesforce.com/s/articleView?id=analytics.bi_edd_limits.htm&release=264.0.0&type=5 "Einstein Discovery has limits for CRM Analytics datasets, models, and predictions.")