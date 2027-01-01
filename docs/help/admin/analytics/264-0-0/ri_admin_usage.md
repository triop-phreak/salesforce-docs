---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2be1c922aad2faee10591b1e7e9c810b150942f4d615f554f6f1d7b03ab8e2be
title: Monitor Usage Statistics for Einstein Discovery for Reports
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/ri_admin_usage.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.ri_admin_usage.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2159eb6ba0983ba73d059df29c63e80257b7b5f041a9203b88e899fda94d706c
description: Einstein Discovery for Reports monitors usage statistics in real time. You can view the usage statistics in your org.
products:
  - Cross Cloud
release: "264"
---
# Monitor Usage Statistics for Einstein Discovery for Reports

Einstein Discovery for Reports monitors usage statistics in real time. You can view the usage statistics in your org.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions. Also available in <strong>Developer</strong> Edition.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d41191e72">User
              Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d41191e72 ">To monitor Einstein Discovery for Reports usage statistics:
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d41191e72 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/images/icon_note.png)

Note Before you begin, Analytics must be enabled in your org. To enable Analytics, see [Basic Analytics Platform Setup](https://help.salesforce.com/s/articleView?id=analytics.bi_help_setup_basic.htm&language=en_US).

To view usage statistics:

1. From Setup, in the Quick Find box, enter Discovery.
2. Under **Einstein Discovery and Einstein Discovery for Reports**, select **Usage**.
    
    ![Usage statistics](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/analytics/images/rd/ri_usage_statistics.png)
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/images/icon_note.png)
    
    Note Times and dates are based on your org’s default time zone.
    
     
    | Statistic | Description |
    | --- | --- |
    | Number of analysis created today | Total number of analyses created in your org since 12:00am today. |
    | Number of analysis currently being created | Total number of analyses that are currently being run in your org. |

#### See Also

- [Einstein Discovery for Reports: Limits and Allocations](https://help.salesforce.com/s/articleView?id=analytics.ri_limits_considerations_allocations.htm&release=264.0.0&type=5 "Learn about the limits, allocations, and considerations for Einstein Discovery for Reports.")