---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 139e3603adc9f1c8a9c94e9fe7d7c708dd4fece55cccc6d327a45b2ae0e66a24
title: Prioritize a Task in the Processing Queue
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/dato_data_prioritize_processing_task.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.dato_data_prioritize_processing_task.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 18c34efdd22b4e9e8062ef31ae9ef6016afbd0e61145a00bcaa3e9016e543861
description: Prioritize your data stream processing tasks by organizing them in the queue based on priority. Place the task at the top of the queue for the highest priority. Priority is allocated based on the placement of the tasks in the queue.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Prioritize a Task in the Processing Queue

Prioritize your data stream processing tasks by organizing them in the queue based on priority. Place the task at the top of the queue for the highest priority. Priority is allocated based on the placement of the tasks in the queue.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d20355e38">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d20355e38 ">To prioritize a task:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d20355e38 ">Admin</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/images/icon_note.png)

Note Previously, if you needed to process over 180 days of data you needed to open a support ticket. You can now process 365 days without having to open a support ticket. For more information click [here](https://salesforce.vidyard.com/watch/WvT6yjghGsdaebYzCs2rmk) to view a short video.

1. On the Connect & Mix tab (1), from the Data Stream List window (2), click the **Processing Queue** icon (3).
    
    ![image showing the processing q icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/salesforce_datorama/images/data/dato_data_processing_q.png)
2. Click the reorder icon, drag the task to the top of the queue for the highest priority, or lower down on the queue based on the task's priority, and then click **Save**.
3. To view all the data streams being processed and their progress in your task, click the expand icon on a task tile.
4. To remove a specific data stream from a task, expand the task tile, hover over the stream, and click the remove icon.
5. To cancel a task, click the settings icon on the task tile and then click **Cancel Task**.
6. Completed tasks remain in the queue for a while and then disappear so that you can see the current tasks in progress.