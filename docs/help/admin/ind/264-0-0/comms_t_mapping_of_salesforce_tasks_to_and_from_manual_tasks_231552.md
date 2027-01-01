---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2d53f8bea1fa0dc03d1106b8e9a33e817b50bba4b197e07ab6aacd4d865507a4
title: Mapping of Salesforce Tasks to and from Manual Tasks
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_mapping_of_salesforce_tasks_to_and_from_manual_tasks_231552.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_mapping_of_salesforce_tasks_to_and_from_manual_tasks_231552.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: abdea384e123e7f412908e19479761375b675187fefa3f271b6dff886762c5bd
description: Order Management can create a Salesforce task that syncs with a manual task. The fields, states, and ownership of those two types of tasks are different, so it's helpful to know how one task maps to the other.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Mapping of Salesforce Tasks to and from Manual Tasks

Order Management can create a Salesforce task that syncs with a manual task. The fields, states, and ownership of those two types of tasks are different, so it's helpful to know how one task maps to the other.

When a manual task's status is updated, the Salesforce task is updated in the following way:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Mapping from a changed manual task to a Salesforce task">
      <colgroup>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d4910e30">
            <p style="margin-bottom:0;">New Manual Task Status</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d4910e35">
            <p style="margin-bottom:0;">New Salesforce Task Status</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="New Manual Task Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d4910e30 ">
            <p style="margin-bottom:0;">Pending</p>
          </td>
          <td data-label="New Salesforce Task Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d4910e35 ">
            <p style="margin-bottom:0;">Not Started</p>
          </td>
        </tr>
        <tr class="">
          <td data-label="New Manual Task Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d4910e30 ">
            <p style="margin-bottom:0;">Ready</p>
          </td>
          <td data-label="New Salesforce Task Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d4910e35 ">
            <p style="margin-bottom:0;">Not Started</p>
          </td>
        </tr>
        <tr class="">
          <td data-label="New Manual Task Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d4910e30 ">
            <p style="margin-bottom:0;">Running</p>
          </td>
          <td data-label="New Salesforce Task Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d4910e35 ">
            <p style="margin-bottom:0;">In Progress</p>
          </td>
        </tr>
        <tr class="">
          <td data-label="New Manual Task Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d4910e30 ">
            <p style="margin-bottom:0;">Completed</p>
          </td>
          <td data-label="New Salesforce Task Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d4910e35 ">
            <p style="margin-bottom:0;">Completed</p>
          </td>
        </tr>
        <tr class="">
          <td data-label="New Manual Task Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d4910e30 ">
            <p style="margin-bottom:0;">Amended</p>
          </td>
          <td data-label="New Salesforce Task Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d4910e35 ">
            <p style="margin-bottom:0;">Canceled</p>
          </td>
        </tr>
        <tr class="">
          <td data-label="New Manual Task Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d4910e30 ">
            <p style="margin-bottom:0;">Canceled</p>
          </td>
          <td data-label="New Salesforce Task Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d4910e35 ">
            <p style="margin-bottom:0;">Canceled</p>
          </td>
        </tr>
        <tr class="">
          <td data-label="New Manual Task Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d4910e30 ">
            <p style="margin-bottom:0;">On Hold</p>
          </td>
          <td data-label="New Salesforce Task Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d4910e35 ">
            <p style="margin-bottom:0;">Deferred</p>
          </td>
        </tr>
        <tr class="">
          <td data-label="New Manual Task Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d4910e30 ">
            <p style="margin-bottom:0;">Scheduled</p>
          </td>
          <td data-label="New Salesforce Task Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d4910e35 ">
            <p style="margin-bottom:0;">Deferred</p>
          </td>
        </tr>
        <tr class="">
          <td data-label="New Manual Task Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d4910e30 ">
            <p style="margin-bottom:0;">Skipped</p>
          </td>
          <td data-label="New Salesforce Task Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d4910e35 ">
            <p style="margin-bottom:0;">Canceled</p>
          </td>
        </tr>
        <tr class="">
          <td data-label="New Manual Task Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d4910e30 ">
            <p style="margin-bottom:0;">Discarded</p>
          </td>
          <td data-label="New Salesforce Task Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d4910e35 ">
            <p style="margin-bottom:0;">Canceled</p>
          </td>
        </tr>
        <tr class="">
          <td data-label="New Manual Task Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d4910e30 ">
            <p style="margin-bottom:0;">Failed Discarded</p>
          </td>
          <td data-label="New Salesforce Task Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d4910e35 ">
            <p style="margin-bottom:0;">Canceled</p>
          </td>
        </tr>
      </tbody>
    </table>

When a Salesforce task is updated, the manual task is updated in the following way:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Mapping from a changed Salesforce task to a manual task">
      <colgroup>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d4910e172">
            <p style="margin-bottom:0;">New Salesforce Task Status</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d4910e177">
            <p style="margin-bottom:0;">New Manual Task Status</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="New Salesforce Task Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d4910e172 ">
            <p style="margin-bottom:0;">Not Started</p>
          </td>
          <td data-label="New Manual Task Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d4910e177 ">
            <p style="margin-bottom:0;">Ready</p>
          </td>
        </tr>
        <tr class="">
          <td data-label="New Salesforce Task Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d4910e172 ">
            <p style="margin-bottom:0;">In Progress</p>
          </td>
          <td data-label="New Manual Task Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d4910e177 ">
            <p style="margin-bottom:0;">Running</p>
          </td>
        </tr>
        <tr class="">
          <td data-label="New Salesforce Task Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d4910e172 ">
            <p style="margin-bottom:0;">Completed</p>
          </td>
          <td data-label="New Manual Task Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d4910e177 ">
            <p style="margin-bottom:0;">Completed</p>
          </td>
        </tr>
        <tr class="">
          <td data-label="New Salesforce Task Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d4910e172 ">
            <p style="margin-bottom:0;">Deferred</p>
          </td>
          <td data-label="New Manual Task Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d4910e177 ">
            <p style="margin-bottom:0;">Ready</p>
          </td>
        </tr>
        <tr class="">
          <td data-label="New Salesforce Task Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d4910e172 ">
            <p style="margin-bottom:0;">Waiting on someone else</p>
          </td>
          <td data-label="New Manual Task Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d4910e177 ">
            <p style="margin-bottom:0;">Running</p>
          </td>
        </tr>
        <tr class="">
          <td data-label="New Salesforce Task Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d4910e172 ">
            <p style="margin-bottom:0;">ANY CUSTOM STATUS</p>
          </td>
          <td data-label="New Manual Task Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d4910e177 ">
            <p style="margin-bottom:0;">THE MANUAL TASK IS NOT UPDATED</p>
          </td>
        </tr>
      </tbody>
    </table>

Salesforce tasks can be owned by either a user or a queue, but manual tasks can be assigned both a user and a queue. Assignment synchronization works as in the following table:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Mapping assignments to owners">
      <colgroup>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d4910e259">
            <p style="margin-bottom:0;">Change to Salesforce task or manual task</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d4910e264">
            <p style="margin-bottom:0;">Effect on other task</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Change to Salesforce task or manual task" class="slds-cell-wrap" style="vertical-align:top;" headers="d4910e259 ">
            <p style="margin-bottom:0;">A manual task is created with no assigned user, but with an assigned queue</p>
          </td>
          <td data-label="Effect on other task" class="slds-cell-wrap" style="vertical-align:top;" headers="d4910e264 ">
            <p style="margin-bottom:0;">The queue is the owner of the Salesforce task.</p>
          </td>
        </tr>
        <tr class="">
          <td data-label="Change to Salesforce task or manual task" class="slds-cell-wrap" style="vertical-align:top;" headers="d4910e259 ">
            <p style="margin-bottom:0;">A manual task changes or adds an assigned user (regardless of the queue assignment)</p>
          </td>
          <td data-label="Effect on other task" class="slds-cell-wrap" style="vertical-align:top;" headers="d4910e264 ">
            <p style="margin-bottom:0;">The user becomes the owner on the Salesforce task.</p>
          </td>
        </tr>
        <tr class="">
          <td data-label="Change to Salesforce task or manual task" class="slds-cell-wrap" style="vertical-align:top;" headers="d4910e259 ">
            <p style="margin-bottom:0;">A manual task with an assigned user changes or adds an assigned queue</p>
          </td>
          <td data-label="Effect on other task" class="slds-cell-wrap" style="vertical-align:top;" headers="d4910e264 ">
            <p style="margin-bottom:0;">The Salesforce owner isn't affected. There's no change.</p>
          </td>
        </tr>
        <tr class="">
          <td data-label="Change to Salesforce task or manual task" class="slds-cell-wrap" style="vertical-align:top;" headers="d4910e259 ">
            <p style="margin-bottom:0;">A Salesforce task changes or adds a user as an owner</p>
          </td>
          <td data-label="Effect on other task" class="slds-cell-wrap" style="vertical-align:top;" headers="d4910e264 ">
            <p style="margin-bottom:0;">The manual task is assigned to that user. The manual task's queue assignment doesn't change.</p>
          </td>
        </tr>
        <tr class="">
          <td data-label="Change to Salesforce task or manual task" class="slds-cell-wrap" style="vertical-align:top;" headers="d4910e259 ">
            <p style="margin-bottom:0;">A Salesforce task changes or adds a queue as an owner</p>
          </td>
          <td data-label="Effect on other task" class="slds-cell-wrap" style="vertical-align:top;" headers="d4910e264 ">
            <p style="margin-bottom:0;">The manual task queue assignment is assigned to that queue, and the user assignment is cleared. It isn't assigned to any user.</p>
          </td>
        </tr>
      </tbody>
    </table>