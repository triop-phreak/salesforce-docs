---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 627c33bcbcc730d845964d6147f92952c953ecd4b1d45152e1b818ee5b056139
title: Configure Subscriber Log Retention
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_error_log_management_configure_log_settings.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_error_log_management_configure_log_settings.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d3e75521311da60f232ba23d939f4204e9b19229d56465fa4d0baee985b43d4d
description: Control how long Life Sciences Cloud retains subscriber logs by setting the retention window on the Log Settings page in the Admin Console.
products:
  - Life Sciences
release: "264"
---
# Configure Subscriber Log Retention

Control how long Life Sciences Cloud retains subscriber logs by setting the retention window on the Log Settings page in the Admin Console.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Lightning Experience</strong></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d25742e70">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>

          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d25742e70 ">To edit subscriber log settings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d25742e70 ">Life Sciences Commercial Admin permission set, which includes the Manage Life Sciences
              Error Logs user permission</td>

          </tr>
        </tbody>
      </table>

Keep subscriber logs for a set number of days, and then delete them automatically. The number of days that you set determines that retention window.

1. From the Admin Console, go to Error Log Management, and then select **Log Settings**.
2. For **Keep Logs For (in Days)**, enter the number of days to keep subscriber logs.
    
    Logs older than this number of days are deleted automatically. If you don’t set the Keep Logs For (in Days) value, then logs are never deleted. Life Sciences Cloud only deletes them if there is a value set and the log is older than that number of days.
3. Save your changes.
    
    Life Sciences Cloud uses the retention window the next time it removes old logs.

To review the logs recorded in your org, see [View and Filter Subscriber Logs](https://help.salesforce.com/s/articleView?id=ind.lsc_error_log_management_view_logs.htm&release=264.0.0&type=5 "Review the errors and diagnostic messages recorded in your org on the Logs page in the Admin Console. Filter the list by criteria such as the log level, date, user, device type, and error source to find the logs that you need.").