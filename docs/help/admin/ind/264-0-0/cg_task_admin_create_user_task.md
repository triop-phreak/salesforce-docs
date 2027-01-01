---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 551c7f70dc5e81dcc05732ad73f3663177cb728aa6ab8f195a60107acb6f7938
title: Create User Tasks
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_task_admin_create_user_task.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_task_admin_create_user_task.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f8542b3219d54df93e731bcfb63cce6b3c2f142cad073a598c9aa13be658fcba
description: For personal tasks and to-do lists that must be completed before a due date, create user task records. Supervisors can create user tasks, and then assign those tasks to their reps. Reps can create user tasks for themselves. A supervisor can monitor a rep’s task and track its status.
products:
  - Consumer Goods
release: "264"
---
# Create User Tasks

For personal tasks and to-do lists that must be completed before a due date, create user task records. Supervisors can create user tasks, and then assign those tasks to their reps. Reps can create user tasks for themselves. A supervisor can monitor a rep’s task and track its status.

### Required Editions

You can add tasks if you’ve a user accountable record.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d21323e48">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d21323e48 ">To create user tasks:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d21323e48 ">
              <p>CGCloud Sales User</p>
              <p style="margin-bottom:0;">OR</p>
              <p style="margin-bottom:0;">CGCloud Retail Sales User AND CGCloud Retail User</p>
            </td>
          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Tasks**, and then click **New Task**.
2. Select the **User Task** record type, and then click **Next**.
3. Provide these details.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d21323e105">Field</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d21323e108">Description</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d21323e105 d21323e108 ">Task Information</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d21323e105 ">Name</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21323e108 ">Name of a user task.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d21323e105 ">Assigned To</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21323e108 ">Individual to whom a task is assigned. By default, a task is assigned to the
                  individual who creates it.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d21323e105 ">Type</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21323e108 ">
                  <p>Type of task. The options are: </p>
                  <ul>
                    <li>Inquiry</li>
                    <li>Complaint</li>
                    <li>Order</li>
                    <li>Placement</li>
                    <li>Service</li>
                    <li>Vehicle</li>
                    <li>Time Entry</li>
                    <li>Training</li>
                    <li>Company</li>
                    <li>Private</li>
                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d21323e105 ">Due Date</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21323e108 ">Date by when a task must be completed.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d21323e105 ">Related To</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21323e108 ">
                  <p>Object to which a task is associated. This attribute is used only with the Consumer
                    Goods Visit Execution app.</p>
                  <p style="margin-bottom:0;">To update this field, select an object, and then select a
                    record. For example, select the Assets object, and then select the Refrigerator
                    record.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d21323e105 ">Task Record Type </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21323e108 ">Record type of a task.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d21323e105 ">Subject</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21323e108 ">
                  <p>Subject of a user task. The options are:</p>
                  <ul>
                    <li>Call</li>
                    <li>Email</li>
                    <li>Send Letter</li>
                    <li>Send Quote</li>
                    <li>Other</li>
                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d21323e105 ">Accountable</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21323e108 ">User who's accountable for a task. By default, the field is populated with the
                  logged-in user's name.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d21323e105 ">Priority</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21323e108 ">
                  <p>Priority of a task. The options are:</p>
                  <ul>
                    <li>High</li>
                    <li>Normal</li>
                    <li>Low</li>
                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d21323e105 ">Status</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21323e108 ">
                  <p>Status of a task. The options are:</p>
                  <ul>
                    <li>Not Started</li>
                    <li>In Progress</li>
                    <li>Completed</li>
                    <li>Waiting for someone else</li>
                    <li>Deferred</li>
                  </ul>
                </td>

              </tr>
              <tr class="">
                <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d21323e105 d21323e108 ">Description Information </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d21323e105 ">Comments</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21323e108 ">User comments.</td>

              </tr>
            </tbody>
          </table>
4. Save your changes.