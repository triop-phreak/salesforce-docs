---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 64d8fd10ee955cb0d6a218b498621c5c01adb894fade5c78fa213530741ea85e
title: View 24-Hour Salesforce Sites Usage History
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/sites_usage_history.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.sites_usage_history.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c1f6b94f853d6a85aa13a3bafdbac74ab3a4024143a1dd74ee88711ba77eadc6
description: You can avoid exceeding your site usage limits. Monitor the bandwidth and request time usage for each of your sites by viewing the usage data tracked on the 24-Hour Usage History related list.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# View 24-Hour Salesforce Sites Usage History

You can avoid exceeding your site usage limits. Monitor the bandwidth and request time usage for each of your sites by viewing the usage data tracked on the 24-Hour Usage History related list.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Developer</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d150161e72">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d150161e72 ">To create and edit Salesforce Sites:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d150161e72 ">
              <p>Customize Application</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Create and Set Up
                Experiences</p>
            </td>

          </tr>
        </tbody>
      </table>

For more information on limits for your Salesforce Sites, see [Salesforce Sites Usage and Billing](https://help.salesforce.com/s/articleView?id=platform.sites_limits.htm&release=264.0.0&type=5 "Salesforce Sites usage is governed by monthly and daily allocations. Understanding these allocations is important to the success of your sites.").

1. From Setup, in the Quick Find box, enter Sites, and then select **Sites**.
2. Click the name of the site you want to view.
3. View the 24-Hour Usage History related list.
    
    Processing time can cause a delay of several minutes for usage information.

The 24-Hour Usage History related list tracks and displays these usage metrics for your site.

 
| Metric | How It's Calculated |
| --- | --- |
| Origin Bandwidth | Bandwidth is calculated as the number of megabytes served and received from the site's origin server. The Daily Limit applies to a rolling 24-hour period. |
| Request Time | “Service request time” is calculated as the total server time in minutes required to generate pages for the site. The Daily Limit applies to a rolling 24-hour period. |

Origin server refers to the web server that hosts your site. Rolling 24-hour period refers to the 24 hours immediately preceding the current time.

For each metric, the related list displays Current Usage, Daily Limit, and the Percent Used.