---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f6cbf69160434747142bc95dde0b47944a53f68a9cd5d6285cacec647b70e692
title: Calculate Promotions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_concept_calculate_promotions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_concept_calculate_promotions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8b82875a2caaef958d767702a8dd25ba76ee47f55f1fd93c0c0e60e1856ea0c1
description: The system calculates promotions by using a nightly batch process (batch calculation).
products:
  - Consumer Goods
release: "264"
---
# Calculate Promotions

The system calculates promotions by using a nightly batch process (batch calculation).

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

The system performs a live calculation every time a promotion is saved.

Batch calculation happens when the system executes the nightly calculation batch. The batch process initially calculates the promotion and considers KPI maps to update these values. After this calculation is completed, the next job takes the updated records and syncs them.

In both cases, the system adds the promotions to a calculation queue. A calculation worker that listens to the queue picks the jobs and processes them out of the queue. To reduce the waiting period of promotion calculation and to improve performance, the application provides these calculation queues:

- Worker Calculation Queues (Process Queues): Use these dynamic queues for the nightly calculation of promotions. For each sales org cluster, the system creates one process queue.
- Object Queues: You can also use these dynamic queues for the nightly calculation of promotions. However, the system creates these queues for every unique combination of sales org, job name, and promotion template.
- Live Calculation Queue: Use this permanent queue for asynchronous write-back of promotions for all sales org clusters.

The schedule promotion calculation endpoint loads the cache with eligible promotions for nightly calculation of promotions. The system sends a message to the process queue (with the promotion IDs) to create and fill object queues. The calculation worker for the sales org cluster then processes each promotion in the object queue.

- **[Run Your Batch Processes](https://help.salesforce.com/s/articleView?id=ind.tpm_task_execute_your_batch_processes.htm&release=264.0.0&type=5)**  
    After you schedule a batch process, you can run it.
- **[Configure Your Batch Processes](https://help.salesforce.com/s/articleView?id=ind.tpm_task_configure_your_batch_processes.htm&release=264.0.0&type=5)**  
    You can specify the custom settings that control the automatic scheduling of batch processes.
- **[Schedule Your Batch Processes](https://help.salesforce.com/s/articleView?id=ind.tpm_task_schedule_and_execute_your_batch_processes.htm&release=264.0.0&type=5)**  
    Schedule batch processes such as Promotion Loader and Customer Segmentation for a sales org by configuring the Batch Process Configuration custom setting once for each worker.
- **[View the Status of Your Batch Run](https://help.salesforce.com/s/articleView?id=ind.view_the_status_of_your_batch_run.htm&release=264.0.0&type=5)**  
    Monitor server batch processes on the Batch Run Status page, which shows the state, progress, and runtime of each process. The page is available only if you enabled monitoring in Processing Services.
- **[Create a Multi-Level Promotion Plan](https://help.salesforce.com/s/articleView?id=ind.tpm_admin_task_multi_level_promotion_planning.htm&release=264.0.0&type=5)**  
    Create promotions at higher levels in the customer hierarchy and push them to customers at lower planning levels at one go.