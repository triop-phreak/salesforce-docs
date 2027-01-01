---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9b93fa969af3a3a21a1006cbe32d59e1262232d97e9b4fedd6ebdac02d6f3f69
title: Enhanced Penny Perfect Pricing V2 for Batch Runs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_reference_admin_enhanced_pricing_condition_batch.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_reference_admin_enhanced_pricing_condition_batch.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a4c15819a43c02acb822ccd8b868b7981ef8b0f7eacfb04a017e909746278e84
description: To process the pricing conditions during a batch run, use the enhanced version (Penny Perfect Pricing V2) of the pricing condition batch through the Apex class in the managed package. The improved version of the Penny Perfect Pricing batch works better with less resources, takes less time, and can handle more pricing conditions.
products:
  - Consumer Goods
release: "264"
---
# Enhanced Penny Perfect Pricing V2 for Batch Runs

To process the pricing conditions during a batch run, use the enhanced version (Penny Perfect Pricing V2) of the pricing condition batch through the Apex class in the managed package. The improved version of the Penny Perfect Pricing batch works better with less resources, takes less time, and can handle more pricing conditions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience </p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and
                <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled
              </p>
            </td>

          </tr>
        </tbody>
      </table>

## Considerations

To make sure data consistency and avoid processing errors, it isn't possible to modify pricing conditions, stage conditions, scale stage conditions, key types, or pricing templates during an active batch run.

## Benefits of using the enhanced version of the Penny Perfect Pricing V2:

- Uses Bulk API instead of REST API to extract or integrate data faster.
- Reads the Last Successful Run datetime field from the Batch Last Successful Run object to identify the latest time the process ran successfully. If there are errors, the Last Successful Run datetime isn’t updated. The time in the Last Successful Run datetime field is used in delta mode execution to extract the latest changed conditions.
- Runs in full or delta mode. Full mode overwrites all conditions, and LastModifiedDate is updated even when the condition doesn’t change. The full mode can have an impact on sync performance. Delta mode updates the merged conditions only when the staged condition values are updated. This runs faster when compared with ‌full mode, as only a subset of conditions are considered.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_admin-264-0-0-production-enus/d2d6585b-a6be-4e90-b3bc-25cae53ca5a6/images/icon_note.png)
    
    Note We recommend scheduling the batch in both full and delta mode executions. Schedule the batch in full mode once a week during initial integration or in exceptional cases (for example, cleanup) and in delta mode once a day (preferably at night so that the updated conditions are available to the field users during their morning sync). Specify the execution type by updating the Run Mode attribute from the Batch Process Configuration records for Penny Perfect Pricing V2 to “delta” or “full.” Batch Process Configuration is relevant only when you trigger the process by using the cgcloud.Scheduler class.
- Runs for all or single sales org. When the batch process runs for all sales organizations, the system creates one single batch run status record per sales org, and each sales org is run via an independent process, making it easier to read and understand Key Performance Indicators (KPIs) for the sales org.
- Enables soft deletion of pricing conditions. The JSON in the Content field is emptied. The process never hard deletes condition records. The process recreates the merged condition even when all stage conditions to be merged are deleted and don’t exist in Salesforce.

- **[Manage Custom Setting for Penny Perfect Pricing V2 Batch](https://help.salesforce.com/s/articleView?id=ind.cg_task_admin_custom_setting_enhanced_pricing_worker.htm&release=264.0.0&type=5)**  
    Consumer Goods Cloud by default runs the enhanced version of the Penny Perfect Pricing batch. The custom setting is created and enabled to run the Pricing Perfect Pricing V2 as part of the demo data upload using static resources while installing the Consumer Goods Cloud managed package. If you’re a customer using Consumer Goods Cloud managed package before Spring ’25, to use Penny Perfect Pricing (V2), manually create the CGCloudServiceComplexPricing custom setting.