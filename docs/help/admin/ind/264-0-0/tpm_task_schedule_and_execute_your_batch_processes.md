---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: edbb4f941b7920c3c092fa259aa6e9da4abf52cbd0b12e4d8abbfbab84173075
title: Schedule Your Batch Processes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_task_schedule_and_execute_your_batch_processes.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_task_schedule_and_execute_your_batch_processes.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0b2aa49e8e9d0b2e15867890367283aa65a346463994c41ed130e9c8fb259094
description: Schedule batch processes such as Promotion Loader and Customer Segmentation for a sales org by configuring the Batch Process Configuration custom setting once for each worker.
products:
  - Consumer Goods
release: "264"
---
# Schedule Your Batch Processes

Schedule batch processes such as Promotion Loader and Customer Segmentation for a sales org by configuring the Batch Process Configuration custom setting once for each worker.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions where Consumer Goods
                Cloud is enabled</p>
            </td>

          </tr>
        </tbody>
      </table>

1. Go to **Setup** | **Custom Setting**.
2. Select the **Batch Process Configuration** setting, and then click **Manage**.
3. If the worker that you need to schedule isn’t yet configured, click **New**.
4. Configure the worker by entering these details:
    
    - Name: Any unique name.
    - Batch Size: 1.
    - Apex Class: Correct name of the Apex Class (can be found in Setup or Apex Classes).
    - Sales Org: ID of the required sales org.
    - Weekdays: Select all the weekdays.
    - Start time: Any hour time in the past according to the GMT time zone.
    - Last Run: Leave this field blank.