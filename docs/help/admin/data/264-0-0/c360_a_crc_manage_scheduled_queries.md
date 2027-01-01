---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6af1626dee849c9d67dd7b93fc11ba7a51125ad6b3a31761daada3057f0ebac8
title: Manage Scheduled Queries
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_crc_manage_scheduled_queries.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_crc_manage_scheduled_queries.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e7010804b1fab3077dff1d0dc012dbf9e3353997ab337b80f6bf7b63f320622b
description: Review the queries scheduled to run on segment publish in a collaboration, check their status, and delete a schedule that you no longer need.
products:
  - Data 360
release: "264"
---
# Manage Scheduled Queries

Review the queries scheduled to run on segment publish in a collaboration, check their status, and delete a schedule that you no longer need.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise Editions</strong></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d206867e56">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d206867e56 ">To view and manage scheduled queries:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d206867e56 ">Data Cloud Architect OR Data Cloud Activation Manager OR Data Cloud Activation Specialist</td>

          </tr>
        </tbody>
      </table>

## View Scheduled Queries

Review the queries scheduled to run on segment publish in a collaboration and check their status.

1. In Data 360, go to the **Clean Rooms** tab.
2. Under **Collaborations**, open the collaboration to review schedules for.
3. Click the **Scheduled Queries** tab to view the details of each query schedule.

## Delete a Schedule

Delete a schedule to stop it from running on future segment publishes. Deleting a schedule doesn't remove the results of runs that it already completed.

1. On the **Scheduled Queries** tab, find the schedule to remove.
2. Click **Delete**.
3. To confirm, click **Delete**.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_note.png)

Note You can't recover a deleted schedule. To schedule the query again, set up a new schedule for the collaboration.