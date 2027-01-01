---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d77e75f32552a1e55fdec2ecf45d913dadd506f41d994e98e0de5fe2f593649b
title: Archive Managed Package Activities Tab
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/archive_o_archive_package_activities_tab.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.archive_o_archive_package_activities_tab.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2362131d6da6712105ad2a396f950025afe9d8f67b6855b69ae456d76728364b
description: View your archive and purge action history from the Activities tab in the Archive managed package. Download logs and reports for the different activities generated, initiate actions, and set up your own customized view.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Archive Managed Package Activities Tab

View your archive and purge action history from the Activities tab in the Archive managed package. Download logs and reports for the different activities generated, initiate actions, and set up your own customized view.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-own_from_salesforce-264-0-0-production-enus/a5ca5c62-de06-47e8-a564-61384690e6c8/images/icon_note.png)

Note This content relates to Archive. For Salesforce Archive, see [Store Data Externally with Salesforce Archive](https://help.salesforce.com/s/articleView?id=xcloud.archive_overview.htm&type=5&language=en_US).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-own_from_salesforce-264-0-0-production-enus/a5ca5c62-de06-47e8-a564-61384690e6c8/images/icon_note.png)

Note Up to Archive Package 20.25, any new activities generate a new record.

To open the Activities table in the default list view of logs, go to the Activities tab.

## Default Fields

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <colgroup>
            <col>
            <col>
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d46444e59">Activity</th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d46444e62">Description</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="Activity" class="slds-cell-wrap" style="vertical-align:top;" headers="d46444e59 ">Activity Name</td>

              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d46444e62 ">Link to activity details, including the Request ID to be used in
                reporting a support ticket.</td>

            </tr>
            <tr class="">
              <td data-label="Activity" class="slds-cell-wrap" style="vertical-align:top;" headers="d46444e59 ">Archive Policy</td>

              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d46444e62 ">
                <p>Link to the Archive policy of this activity log. To access the
                  Archive policy details, click the policy name. </p>
                <p style="margin-bottom:0;">This link appears
                  when an activity is initiated via an Archive policy.</p>
              </td>

            </tr>
            <tr class="">
              <td data-label="Activity" class="slds-cell-wrap" style="vertical-align:top;" headers="d46444e59 ">sObjectName</td>

              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d46444e62 ">Root object as defined by the policy.</td>

            </tr>
          </tbody>
        </table>

## Activity Status Fields

 
| Status | Description |
| --- | --- |
| `Aborted` | The policy was aborted in the middle of a policy run. |
| `Aborting` | Start of the `Aborted` process. |
| `Disabled By User` | The policy was deactivated in the middle of a policy run. |
| `Discarded` | All records from this import activity were moved to the Recycle Bin. |
| `Ended` | The activity completed successfully. |
| `Ended With Errors` | The activity completed successfully but with errors. |
| `Failed` | No records archived. |
| `No Records` | No records archived. |
| `Process Exceeds 23h` | The activity started and ran successfully until it reached a time limit. When a policy is set to run daily, this status shows a process has exceeded the time limit. |
| `Process Exceeds 120h` | The activity started and ran successfully until it reached a time limit. When a policy is set to run more than one time per day within a five-day period, this status indicates partial success before exceeding the time limit. |
| `Process Exceeds 168h` | The activity started and ran successfully until it reached a time limit. When a policy is set to run for more than a seven-day period, this status indicates partial success before exceeding the time limit. |
| `Query Timeout` | The activity started and ran successfully until it reached a time limit. The timeout period elapsed before the operation was completed, or when the server wasn't responding. |
| `Started` | An activity started. |
| `Too Many Failures` | Too many failures are detected in read or delete, and the archiving process is abandoned to save API calls. |

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-own_from_salesforce-264-0-0-production-enus/a5ca5c62-de06-47e8-a564-61384690e6c8/images/icon_note.png)

Note On the Action Type in your CSV file, the results include Archive, Purge, Retention, and Unarchive Period Expiration.

The statuses available are:

- `Ended With Errors`: A partially completed Archive job. You can view the execution details and download a CSV file of the failed records.
- `Failure`: Any records that fail appear in a separate CSV file.
- `Success` and `Skipped Records`: All successful records and records that weren't archived due to the Salesforce Data Protection Period, or were recently unarchived, appear in one CSV file.

## Other Fields

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <colgroup>
            <col>
            <col>
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d46444e316">Name</th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d46444e319">Description</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d46444e316 ">Attempted Root Records</td>

              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d46444e319 ">Primary records, total skipped root records, and records failed
                to change.</td>

            </tr>
            <tr class="">
              <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d46444e316 ">Execution Details</td>

              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d46444e319 ">A link to a report of all records that the activity attempted to
                process, whether the execution fails or succeeds.</td>

            </tr>
            <tr class="">
              <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d46444e316 ">Failed Records</td>

              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d46444e319 ">A link to a report of only records that failed to be processed.
                Review the report to identify specific records and take remediation
                steps.</td>

            </tr>
            <tr class="">
              <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d46444e316 ">Primary Records</td>

              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d46444e319 ">Number of root records archived.</td>

            </tr>
            <tr class="">
              <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d46444e316 ">Records Failed</td>

              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d46444e319 ">Number of records that weren't processed.</td>

            </tr>
            <tr class="">
              <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d46444e316 ">Total Records Attempted</td>

              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d46444e319 ">Total number of records attempted.</td>

            </tr>
            <tr class="">
              <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d46444e316 ">Total Skipped Root Records</td>

              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d46444e319 ">
                <p>Total number of root records that were intentionally skipped.
                </p>
                <p style="margin-bottom:0;">For example, data that is protected from being archived using
                  the Salesforce Data Protection Period setting.</p>
              </td>

            </tr>
          </tbody>
        </table>

## Action Types

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <colgroup>
            <col>
            <col>
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d46444e411">Action</th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d46444e414">Description</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d46444e411 ">Analyzer</td>

              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d46444e414 ">Audit of analyses run.</td>

            </tr>
            <tr class="">
              <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d46444e411 ">Discard-staged-import</td>

              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d46444e414 ">Audit of staged data deletion.</td>

            </tr>
            <tr class="">
              <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d46444e411 ">Archive</td>

              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d46444e414 ">Audit of every archive policy run.</td>

            </tr>
            <tr class="">
              <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d46444e411 ">Export</td>

              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d46444e414 ">Audit of export Archive Search results.</td>

            </tr>
            <tr class="">
              <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d46444e411 ">Export and Download</td>

              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d46444e414 ">Audit of export Archive Search results downloaded into a CSV
                file.</td>

            </tr>
            <tr class="">
              <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d46444e411 ">Import-data-archive*</td>

              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d46444e414 ">Audit of data imported to Archive.</td>

            </tr>
            <tr class="">
              <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d46444e411 ">Import-data-load*</td>

              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d46444e414 ">Audit of data imported to the secure staging area.</td>

            </tr>
            <tr class="">
              <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d46444e411 ">Purge</td>

              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d46444e414 ">Audit of purge policies run.</td>

            </tr>
            <tr class="">
              <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d46444e411 ">Purge by Retention</td>

              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d46444e414 ">Audit of retention policies run.</td>

            </tr>
            <tr class="">
              <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d46444e411 ">Right To Be Forgotten (RTBF)</td>

              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d46444e414 ">
                <p>Not applicable in Archive package.</p>
                <p style="margin-bottom:0;">RTBF action is only reported
                  in Archive Console.</p>
              </td>

            </tr>
            <tr class="">
              <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d46444e411 ">Unarchive</td>

              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d46444e414 ">Audit of every unarchive policy run.</td>

            </tr>
            <tr class="">
              <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d46444e411 ">Unarchive SDK</td>

              <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d46444e414 ">Audit of data programmatically removed via the SDK.</td>

            </tr>
          </tbody>
        </table>

- **[Filter the Activities List View](https://help.salesforce.com/s/articleView?id=platform.archive_o_archive_package_activities_tab.htm&release=264.0.0&type=5)**  
    Filter the fields in the Activities table for a specific view in the Archive managed package.
- **[Undo an Archive Operation](https://help.salesforce.com/s/articleView?id=platform.archive_o_archive_package_activities_tab.htm&release=264.0.0&type=5)**  
    Salesforce admins can undo any completed operation and restore records in the Archive managed package.
- **[Abort an Archive Operation](https://help.salesforce.com/s/articleView?id=platform.archive_o_archive_package_activities_tab.htm&release=264.0.0&type=5)**  
    Abort a running activity in the Archive managed package. This process is identical for Unarchive and Export activities.

## Filter the Activities List View

Filter the fields in the Activities table for a specific view in the Archive managed package.

1. Click **Show Filters**.
2. Click **Add Filter**.
3. Select a **Field**.
4. Select an **Operator**.
5. Enter a value. Or if you selected the field type **Action Type**, select a value from the dropdown menu.
6. Click **Done**.
7. Click **Save**.
    
    A success message appears.

### Display and Remove Fields in the Archive Activities Log

Choose the fields you want displayed in the Activities Log.

1. In the Activities log, click the gear icon to view the List View Controls.
2. Select **Select Fields to Display** .
3. Add the fields you want displayed.
    
    These default fields are displayed in the Activities Log.
    
    - Attempted root records: Primary records, total skipped root records, and records failed to change.
    - Primary records: Number of root records archived.
    - Records that failed to change: Number of root records that failed to archive.
    - Total attempted records: Total number of records attempted.
    - Total skipped root records: Total number of root records that were intentionally skipped.
        
        For example, data that is protected from being archived using the Salesforce Data Protection Period setting.
4. Click **Save** .

### Remove Activities List View Filter

To remove filters in the Activities table, click the X in the corner of the filter, or select Remove All.

## Undo an Archive Operation

Salesforce admins can undo any completed operation and restore records in the Archive managed package.

Users require the Archive Enable Unarchive permission set.

1. Go to the Activities tab.
2. From the dropdown list, select **All Logs**.
3. Locate the operation you want to undo.
4. From the dropdown list, select **Edit**.
5. To restore archived records from the log back into Salesforce, click **Undo**.

## Abort an Archive Operation

Abort a running activity in the Archive managed package. This process is identical for Unarchive and Export activities.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-own_from_salesforce-264-0-0-production-enus/a5ca5c62-de06-47e8-a564-61384690e6c8/images/icon_note.png)

Note This content relates to Archive. For Salesforce Archive, see [Store Data Externally with Salesforce Archive](https://help.salesforce.com/s/articleView?id=xcloud.archive_overview.htm&type=5&language=en_US).

Common use cases for aborting a running activity include:

- The job is taking too long to complete.
- You ran the activity by mistake.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d46444e872">Archive Abort Permission Sets</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Archive Abort Permission Sets" class="slds-cell-wrap" style="vertical-align:top;" headers="d46444e872 ">Archive Abort Archive Activity</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d46444e872 ">Permission to abort running archive activity with
                  <code>Started</code> status.
                </td>

              </tr>
              <tr class="">
                <td data-label="Archive Abort Permission Sets" class="slds-cell-wrap" style="vertical-align:top;" headers="d46444e872 ">Archive Abort Export Activity</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d46444e872 ">Permission to abort running export activity with
                  <code>Started</code> status.
                </td>

              </tr>
              <tr class="">
                <td data-label="Archive Abort Permission Sets" class="slds-cell-wrap" style="vertical-align:top;" headers="d46444e872 ">Archive Abort Unarchive Activity</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d46444e872 ">Permission to abort running unarchive activity with
                  <code>Started</code> status.
                </td>

              </tr>
            </tbody>
          </table>

1. Go to the Activities tab.
2. Select the activity with a `Started` status that you want to abort.
3. Click the Activity name and select **Edit**.
4. Click **Abort**.
5. In the window, select a reason for aborting the operation from the dropdown list.
    
    This step is mandatory. The reason selected appears in the downloaded CSV file.
6. Click **Abort**.
    
    A success message is displayed.
7. Go to the Activities tab and view the Status column. Valid values for Status are:
    
    `Aborted`—Abort operation has completed, or operation hasn't started yet.
    
    `Aborting`—Abort operation is in progress. The process can take up to 90 minutes. During this period, any ongoing bulk record processing is canceled, and the details of the abort process are logged in the CSV file.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-own_from_salesforce-264-0-0-production-enus/a5ca5c62-de06-47e8-a564-61384690e6c8/images/icon_note.png)
    
    Note If **Abort** is clicked quickly, Status can change from `Started` to `Aborted`, skipping `Aborting` altogether.
    
    These fields can be seen as display fields in the activities log.
    
    - Abort Reason
    - Triggered By
    - Triggered On
8. From the Execution Details column, download the CSV file.
    
    This file provides information on what records were processed before the Abort action was triggered.
9. From the Failed Records column, download the CSV file.
    
    This file provides information on records that failed to be processed before the Abort action was triggered.