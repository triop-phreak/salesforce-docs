---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e2bbae1dea50d7078a1be51d12ebf765114a66240c511c4b1891d4a075c096ba
title: Schedule a Processing Services Batch
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_task_admin_schedule_offcore_batch_process.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_task_admin_schedule_offcore_batch_process.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 61e478babf07fd1f459ff49236185407e737d893a4678992aa0b39fa554dcc1c
description: To recalculate data, schedule a Processing Services batch process to run on a particular day and time.
products:
  - Consumer Goods
release: "264"
---
# Schedule a Processing Services Batch

To recalculate data, schedule a Processing Services batch process to run on a particular day and time.

### Required Editions

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_admin-264-0-0-production-enus/d2d6585b-a6be-4e90-b3bc-25cae53ca5a6/images/icon_note.png)

Note

Processing Services batch processes are part of the Consumer Goods Cloud Enhanced Model, which is delivered as a managed package.

If you use the Consumer Goods Cloud Enhanced Platform Data Model, or you aren't sure which data model your org uses, see [Understand Retail Execution Data Models](https://help.salesforce.com/s/articleView?id=ind.cg_concept_understand_re_models.htm&language=en_US).

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience </p>
              <p style="margin-bottom:0;">Available in <strong>Enterprise</strong> and
                <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled
              </p>
            </td>
          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d22622e58">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d22622e58 ">To schedule a CG Processing Services batch process:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d22622e58 ">
              <p>CGCloud Business Admin</p>
              <p style="margin-bottom:0;">OR</p>
              <p style="margin-bottom:0;">CGCloud Retail Business Admin</p>
            </td>
          </tr>
        </tbody>
      </table>

Pair the Salesforce org with the CG Processing Services.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_admin-264-0-0-production-enus/d2d6585b-a6be-4e90-b3bc-25cae53ca5a6/images/icon_important.png)

Important Penny Perfect Pricing V1 batch process is retiring in Winter ’26. See [Penny Perfect Pricing V1 is Retired](https://help.salesforce.com/s/articleView?id=release-notes.rn_retail_ppp_v1_retire.htm&release=258&type=5&language=en_US).

1. From Setup, in the Quick Find box, find and select **Custom Settings**.
2. Next to the Batch Process Configuration setting, click **Manage**.
3. On the Batch Process Configuration Edit page, click **New**.
4. Enter the details, and then save your changes.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d22622e129">Field</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d22622e132">Description</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d22622e129 ">Name</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d22622e132 ">Name of the batch process configuration record.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d22622e129 ">Apex Class</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d22622e132 ">
                  <p>Apex class corresponding to the batch process configuration record.</p>
                  <p>To flatten the
                    org unit hierarchy for the Customer Segmentation server, select
                    <strong class="uicontrol">ScheduleCGCloudServiceFlattenOrgUnit</strong>.
                  </p>
                  <p>To flatten the
                    account hierarchy for the Customer Segmentation server using Processing Services, select
                    <strong class="uicontrol">ScheduleCGCloudServFlattenAccHierarchy</strong> .
                  </p>
                  <p>To condense
                    information from various complex pricing tables and create pricing conditions as JSON
                    text, select <strong class="uicontrol">ScheduleCGCloudServiceComplexPricing</strong>.</p>
                  <p style="margin-bottom:0;">To create
                    customer sets from the Customer Segmentation configuration, select
                    <strong class="uicontrol">ScheduleCGCloudServCustomerSegmentation</strong>.
                  </p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d22622e129 ">Days</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d22622e132 ">Select the days of the week to run the process. </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d22622e129 ">Start Time</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d22622e132 ">Time to start the process.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d22622e129 ">Sales Org</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d22622e132 ">
                  <p>Applicable sales org. You can apply the batch process to a single sales org or to
                    all sales orgs (when no sales org is selected). </p>
                  <p>CG Processing Services batch process
                    and applicable sales orgs:</p>
                  <ul>
                    <li>ScheduleCGCloudServiceFlattenOrgUnit: All sales orgs or a single sales org</li>
                    <li>ScheduleCGCloudServFlattenAccHierarchy: All sales orgs</li>
                    <li>ScheduleCGCloudServiceComplexPricing: All or single sales org</li>
                    <li>ScheduleCGCloudServCustomerSegmentation: Single sales org</li>
                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d22622e129 ">Refresh Account Product List</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d22622e132 ">
                  <p>If selected, the system checks all volume and condition records and generates the
                    entire list.</p>
                  <p style="margin-bottom:0;">If this option isn’t selected, the system considers only the volume or
                    condition records that have changed since the last batch process run and only updates the
                    Account Product List with the modifications.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d22622e129 ">Promotion Template</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d22622e132 ">The 18-character promotion template ID that’s used for batch process
                  triggers.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d22622e129 ">Job Name</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d22622e132 ">Name of the job. It can have up to 255 characters.</td>

              </tr>
            </tbody>
          </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_admin-264-0-0-production-enus/d2d6585b-a6be-4e90-b3bc-25cae53ca5a6/images/icon_note.png)

Note

The Penny Perfect Pricing batch (ScheduleCGCloudServiceComplexPricing) doesn’t support processing of pricing conditions with special characters in key types. See [Create Pricing Condition Stage Records](https://help.salesforce.com/s/articleView?id=ind.cg_concept_admin_pricing_condition_stage.htm&release=264.0.0&type=5 "If you aren't importing pricing conditions from an Enterprise Resource Planning (ERP) system, you can manually create the order header and order item condition records in the Pricing Condition Stage table. The pricing worker batch (ScheduleCGCloudServiceComplexPricing) condenses the information from the Pricing Condition Stage and Pricing Condition Scale Stage to arrive at the complex pricing conditions.").

After scheduling the processing services batches, schedule the Scheduler.cls Apex class, which picks up the configured Apex classes and runs the processing services batches. It’s recommended to set an hourly frequency to run the batch. To schedule the processing services batch jobs to run on an hourly basis, call the System.schedule method. See the [Using the System.schedule Method](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_scheduler.htm) section in the Apex Developer Guide.

- **[Enhanced Penny Perfect Pricing V2 for Batch Runs](https://help.salesforce.com/s/articleView?id=ind.cg_reference_admin_enhanced_pricing_condition_batch.htm&release=264.0.0&type=5)**  
    To process the pricing conditions during a batch run, use the enhanced version (Penny Perfect Pricing V2) of the pricing condition batch through the Apex class in the managed package. The improved version of the Penny Perfect Pricing batch works better with less resources, takes less time, and can handle more pricing conditions.

#### See Also

- [Apex Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.240.0.apexcode.meta/apexcode/apex_scheduler.htm)
- [CG Cloud Processing Services](https://help.salesforce.com/s/articleView?id=ind.cg_concept_admin_pair_processing_service.htm&type=5&language=en_US)