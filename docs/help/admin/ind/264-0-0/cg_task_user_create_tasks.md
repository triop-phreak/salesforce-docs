---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d560208f0f875d4e028d4607093fbc4de4fa34fa9b34856fec840950a9ec2d79
title: Create User Tasks in the Consumer Goods Cloud Offline Mobile App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_task_user_create_tasks.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_task_user_create_tasks.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 38810b75b2c442d7449b9f0db1653d357a9102409d8290925b511efacca1cdb0
description: Track personal to-do lists or administrative actions in the Consumer Goods Cloud with user tasks. Unlike customer tasks, which relate to a specific account, use user tasks for non-customer activities to complete internal assignments by a specific due date and make sure that personal actions aren’t missed.
products:
  - Consumer Goods
release: "264"
---
# Create User Tasks in the Consumer Goods Cloud Offline Mobile App

Track personal to-do lists or administrative actions in the Consumer Goods Cloud with user tasks. Unlike customer tasks, which relate to a specific account, use user tasks for non-customer activities to complete internal assignments by a specific due date and make sure that personal actions aren’t missed.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d18715e59">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d18715e59 ">To create tasks:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d18715e59 ">
              <p>CGCloud Supervisor </p>
              <p>OR </p>
              <p>CGCloud Retail Supervisor User AND CGCloud
                Retail User</p>
              <p>OR</p>
              <p>CGCloud Sales User</p>
              <p style="margin-bottom:0;">OR</p>
              <p style="margin-bottom:0;">CGCloud Retail Sales User AND CGCloud
                Retail User</p>
            </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_user-264-0-0-production-enus/c8918d09-ee7d-44b4-96bc-a8b9cd3faea6/images/icon_note.png)

Note The first sync of the day removes a task if a supervisor or admin changes the task status to Closed, Completed, or Canceled in Salesforce. Regular syncs don't update task status if it's already in a final state.

To create a task:

1. From the Tasks Overview, tap **Add Task**.
2. To select a user, tap **User**.
3. Enter a description.
4. Select a date.
5. Tap **Create**.