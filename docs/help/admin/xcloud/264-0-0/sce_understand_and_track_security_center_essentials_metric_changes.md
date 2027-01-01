---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b75dc98e0ea2794ae7b04571c47e9a9fecb0ce0ef01c2ae587eb3b900b6bf800
title: Understand and Track Security Center Essentials Metric Changes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/sce_understand_and_track_security_center_essentials_metric_changes.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.sce_understand_and_track_security_center_essentials_metric_changes.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 57aa00d3a773f38bbdc66927198c6a8280446c003627b37184879749ab27993e
description: Security Center Essentials tracks multiple important metrics for your org. Each metric has a detail page that helps you understand how your org’s ecosystem and configurations change over time. Use these charts to identify activity patterns, make adjustments as necessary, and ensure that your org’s security posture meets or exceeds your baseline.
products:
  - Security
release: "264"
---
# Understand and Track Security Center Essentials Metric Changes

Security Center Essentials tracks multiple important metrics for your org. Each metric has a detail page that helps you understand how your org’s ecosystem and configurations change over time. Use these charts to identify activity patterns, make adjustments as necessary, and ensure that your org’s security posture meets or exceeds your baseline.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All</strong> editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d74143e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d74143e63 ">To view Security Center Essentials:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d74143e63 ">View Security Center Pages system permission</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/images/icon_note.png)

Note

This content relates to Security Center Essentials. Licensed Security Center customers get the full-featured, multitenant version with additional capabilities.

For all metrics except Security Health Check, the detail page displays data in multiple ways across time or for a specific date.

![Security Center Essentials metric detail page](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/security/images/sce_metric_detail_page.png)

1. The Changes view shows changes to the number of installed add-ons or configurations on a specific date or date range or over a 30-day period. For example, two managed packages were installed on June 5, 2026.
2. The All Data view shows the number of add-ons installed or uninstalled or configurations made on one specific date for your org. For example, your org has 20 total managed packages installed. On May 14, one of those managed package was installed.
    
    On the Changes view:
3. Total Count Trend tracks the total count of installed add-ons or configured items—such as managed packages, connected apps, or IP ranges—present in the org over a 30-day period. The day’s count is available for each day that data was collected. Hover over the dot to view. The trend line remains stable when no new configuration events occur and shifts up or down when configurations are added or removed. The table below the graph shows details for changes across a wider range of dates that you select.
4. Daily Changes shows the number of configuration or other changes occurring on a specific day. For example, a change count of 2 indicates that two items were added, two items were deleted, or one item was added and one item was deleted. If no bar appears, no changes occurred.
5. The Changes by Date table shows you change details for a date range.
6. Use filters to filter table data by Field Name, Operator, and Value.
7. Click Update Data to collect the latest metric data.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/images/icon_example.png)

Example

You’re a security admin. From the Security Center Essentials Security Landscape, you notice an increase in the number of unmanaged packages in your org: from three to six since the last time you checked. You know that unmanaged packages may pose security or performance risks, so you want more information. The Unmanaged Packages Metric detail page tells you that two days ago, four new unmanaged packages were installed and one was uninstalled. Those activities account for the increase from three to six that you noticed. From the metric detail page’s Changes by Date table, you learn that a single user made the changes, so you follow up with that user to make sure that the newly installed packages are secure and appropriately used.