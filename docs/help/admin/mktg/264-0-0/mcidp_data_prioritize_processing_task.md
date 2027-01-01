---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a76a0585d648f14848cbf5b3eaf9d18bbd3ab9754f6feb91aa78fd02917d60ce
title: Prioritize a Task in the Processing Queue in MDP
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mcidp_data_prioritize_processing_task.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mcidp_data_prioritize_processing_task.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f90325ec74576fb93ddcc197ca2cfdbae3df67584e42ac673f1de5131e5c7883
description: Prioritize your data stream processing tasks by organizing them in the queue based on priority. Place the task at the top of the queue for the highest priority. Priority is allocated based on the placement of the tasks in the queue.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Prioritize a Task in the Processing Queue in MDP

Prioritize your data stream processing tasks by organizing them in the queue based on priority. Place the task at the top of the queue for the highest priority. Priority is allocated based on the placement of the tasks in the queue.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d38532e38">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d38532e38 ">To prioritize a task:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d38532e38 ">Admin</td>

          </tr>
        </tbody>
      </table>

1. On the Import tab, from the Data Stream List window, click the **Processing Queue** icon.
2. Click the reorder icon, drag the task to the top of the queue for the highest priority, or lower down on the queue based on the task's priority, and then click **Save**.
3. To view all the data streams being processed and their progress in your task, click the expand icon on a task tile.
4. To remove a specific data stream from a task, expand the task tile, hover over the stream, and click the remove icon.
5. To cancel a task, click the settings icon on the task tile and then click **Cancel Task**.
6. Completed tasks remain in the queue for a while and then disappear so that you can see the current tasks in progress.