---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8765253b414e44c8a8ae01b2746a580a8abd19baaf94610b96e11701eddaab14
title: Verify That Scheduled Batches Are Running
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/salesforce_maps_adv_finetune_batch.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.salesforce_maps_adv_finetune_batch.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0c2c5901ece51e055049a8d5e46d76ed3832cf89806e56fbcc81d46ed9295ea9
description: If you're unsure whether your Salesforce Maps Advanced data is being kept up to date through scheduled batches, check the status of the scheduled job in Setup.
products:
  - Sales Cloud
  - Salesforce Maps
release: "264"
---
# Verify That Scheduled Batches Are Running

If you're unsure whether your Salesforce Maps Advanced data is being kept up to date through scheduled batches, check the status of the scheduled job in Setup.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=sales.salesforce_maps_editions.htm&amp;release=264.0.0&amp;type=5" title="Identify supported Salesforce editions, user interfaces, and product areas.">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d17689e60">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d17689e60 ">To customize settings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d17689e60 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Jobs, and then select **Scheduled Jobs**.
2. Navigate to the Advanced Route Reoptimization Template Batch job and identify when the job started and is scheduled to run next. About every hour, the product checks to see if there are any visit plans with route optimization scheduled. If there are, the batch job runs and updates route and schedule data in those visit plans.
    
    ![Scheduled Jobs page with the Advanced Route Optimization Template Batch job highlighted.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-salesforce_maps-264-0-0-production-enus/470e31c4-9f37-44e3-aa22-ccb28226cfc9/salesforce_maps/images/scheduled_jobs.png)

![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-salesforce_maps-264-0-0-production-enus/470e31c4-9f37-44e3-aa22-ccb28226cfc9/images/icon_warning.png)

Warning If you delete the Advanced Route Reoptimization Template Batch job, you disable scheduled batches for all visit plans.

#### See Also

- [Keep Salesforce Data up to Date](https://help.salesforce.com/s/articleView?id=sales.salesforce_maps_adv_prepare_batch.htm&release=264.0.0&type=5 "Schedule batches to send and receive data to Salesforce Maps Advanced routing.")