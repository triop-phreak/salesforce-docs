---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 97233a6ca1de4069772a328025ab48ca8e50e250531c5bf1a9ed1030cc55448b
title: View and Filter Subscriber Logs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_error_log_management_view_logs.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_error_log_management_view_logs.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 160d41ae26893685257515cbd3f5a1a5c9abb569c650559f4d37b2457f8d6f21
description: Review the errors and diagnostic messages recorded in your org on the Logs page in the Admin Console. Filter the list by criteria such as the log level, date, user, device type, and error source to find the logs that you need.
products:
  - Life Sciences
release: "264"
---
# View and Filter Subscriber Logs

Review the errors and diagnostic messages recorded in your org on the Logs page in the Admin Console. Filter the list by criteria such as the log level, date, user, device type, and error source to find the logs that you need.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Lightning Experience</strong></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d209064e70">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>

          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d209064e70 ">To view and manage subscriber logs:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d209064e70 ">Life Sciences Commercial Admin permission set, which includes the Manage Life Sciences
              Error Logs user permission</td>

          </tr>
        </tbody>
      </table>

The Logs page shows the subscriber logs recorded in your org as a scrollable list. The list loads in batches and fetches more logs as you scroll, so large log volumes stay responsive. The page is read-only; you can't edit or delete individual logs. Logs are removed automatically based on the retention window that you set on the Log Settings page.

1. From the App Launcher, find and select **Admin Console**.
2. Go to Error Log Management, and then select **Logs**. The page shows error logs based on the number of days set in the Keep Logs For (in Days) setting on the Log Settings page.
3. Review the details of each log in the list.
    
    Each log shows this information.
    
    - **Log Name**—The log's record name.
    - **Error Date**—When the message was logged.
    - **Origin Type**—Where the log came from, such as server-side processing or the mobile app.
    - **User**—A link to the user who encountered the message. If the user can't be identified, the log shows User not found.
    - **Error Code**—The code associated with the message.
    - **Message**—The text of the log message.
4. To narrow the list, set one or more filters at the top of the page.
    
    You can combine filters.
    
    - **View**—Show all logs or only logs of a specific level: Error, Warn, Info, Debug, Exception, or Verbose. The default is Error.
    - **Log Name**—Match logs by record name.
    - **Date range**—Show logs from a preset period, such as Today, Yesterday, This Week, or Last Month, or set a custom start and end date. The default is the last month.
    - **Device Type**—Show logs from all devices or from a specific device type: iPad, iPhone, or Android. Use this filter to isolate logs that originated in the mobile app.
    - **User**—Show logs for a specific user.
    - **Error Source**—Show logs from a specific location in the process.
5. To return to the default filters, select **Reset**.

To change how long logs are kept, see [Configure Subscriber Log Retention](https://help.salesforce.com/s/articleView?id=ind.lsc_error_log_management_configure_log_settings.htm&release=264.0.0&type=5 "Control how long Life Sciences Cloud retains subscriber logs by setting the retention window on the Log Settings page in the Admin Console.").

#### See Also

- [Configure Subscriber Log Retention](https://help.salesforce.com/s/articleView?id=ind.lsc_error_log_management_configure_log_settings.htm&release=264.0.0&type=5 "Control how long Life Sciences Cloud retains subscriber logs by setting the retention window on the Log Settings page in the Admin Console.")