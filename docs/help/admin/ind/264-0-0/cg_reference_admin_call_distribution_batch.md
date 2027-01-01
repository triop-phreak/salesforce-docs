---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5e380caa7975aa9d240b26c83ccd81167af7713e9be49035512537c263578fef
title: CallOrderDistributionReOrgBatch
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_reference_admin_call_distribution_batch.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_reference_admin_call_distribution_batch.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0ffbbaa78c2eb4e439b0b0d0818a9466fe6dc37f4d730d2b7a314b32494e4f8d
description: To show relevant and accurate visits and orders on the Consumer Goods offline mobile app, use the CallOrderDistributionReOrgBatch batch. The batch process identifies all the past visits and orders of accounts that are distribution relevant (Distribution Relevant is true). Only the distribution relevant order and visit records are synced on the mobile app. The batch ignores the visits and orders that have Distribution Relevant as false.
products:
  - Consumer Goods
release: "264"
---
# CallOrderDistributionReOrgBatch

To show relevant and accurate visits and orders on the Consumer Goods offline mobile app, use the CallOrderDistributionReOrgBatch batch. The batch process identifies all the past visits and orders of accounts that are distribution relevant (Distribution Relevant is true). Only the distribution relevant order and visit records are synced on the mobile app. The batch ignores the visits and orders that have Distribution Relevant as false.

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
                <strong>Unlimited</strong> Editions where Consumer Goods Cloud is enabled
              </p>
            </td>

          </tr>
        </tbody>
      </table>

## Configuration of Distribution Reorganization Settings

Firstly, you must set up the distribution reorganization custom settings (CallDistributionSetting and OrderDistributionSetting) for visits and orders. Use these settings to specify Distribution Relevant Count (number of latest records to show) and Distribution Relevant CutOff Date (number of most recent days to include records from) for both visits and orders. See [Configure ‌Distribution Reorganization Settings](https://help.salesforce.com/s/articleView?id=ind.cg_task_configure_distribution_reorg.htm&release=264.0.0&type=5 "The distribution reorganization settings, together with sync rules, tracked objects, and named queries, determine the records that are shown in offline mobile devices. Typically, you create distribution reorganization settings for visits and orders.").

## Batch Processing

By default, visits and orders are created with Distribution Relevant as true. During the batch run, based on these conditions, the Distribution Relevant field‌ is updated for the visits and order records of each account.

You can run this batch process manually or run it at a scheduled time. See [Batch Processing](https://help.salesforce.com/s/articleView?id=ind.cg_retail_concept_admin_batch_processing.htm&release=264.0.0&type=5 "To fulfill business processes, run the batch processes available with the Consumer Good Cloud managed package. These batch processes require that the master data be loaded into the system. You can run a batch job manually, and you can use the settings to customize the process.").

Distribution Relevant is updated from true to false for these visits and orders.

- Visits in the Abandoned status.
- Planned visits with a start date that isn’t between the current date (Today) and Distribution Relevant CutOff Date.
- Completed visits with a start date that isn’t between the current date and Distribution Relevant CutOff Date and the total number of recently completed visits greater than Distribution Relevant Count.
- Orders in the Canceled phase.
- Orders that aren’t in the Ready or Canceled phase with an order date that isn’t between the current date and Distribution Relevant CutOff Date.
- Ready orders with an order date that isn’t between the current date and Distribution Relevant CutOff Date and the total number of recently ready orders greater than Distribution Relevant Count.

Based on the Consumer Goods Cloud managed package that you are using, Distribution Relevant is updated from true to false for these visits and orders as well.

- In Progress visits with a start date that isn’t between any future date and Distribution Relevant CutOff Date (for Spring ’25).
- In Progress visits without a related tour (for Winter ’25).
- In Progress visits with a related tour and with a start date that isn’t between the current date (Today) and Distribution Relevant CutOff Date (for Winter ’25).
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_admin-264-0-0-production-enus/d2d6585b-a6be-4e90-b3bc-25cae53ca5a6/images/icon_note.png)
    
    Note Related tours are applicable exclusively for Direct Store Delivery and Van Sales visits.
- In Progress visits marked with Distribution Relevant as false regardless of the tour assignment (Prior to Winter ’25).

Distribution Relevant remains unchanged as true for these visits and orders.

- In Progress visits or Planned visits having a start date between the current date and Distribution Relevant CutOff Date.
- Completed visits with a start date between the current date and Distribution Relevant CutOff Date.
- Completed visits with a start date that isn’t between the current date and Distribution Relevant CutOff Date and the total number of recently completed visits count ‌less than Distribution Relevant Count.
- Ready orders that have an order date between the current date and Distribution Relevant CutOff Date.
- Ready orders with an order date that isn’t between the current date and Distribution Relevant CutOff Date and the total number of recent ready orders count less than Distribution Relevant Count.
- Orders with a phase other than Ready or Canceled and an order date between the current date and Distribution Relevant CutOff Date.

## Considerations

Keep these considerations in mind during the batch run:

- The batch considers only the accounts that have Customer as the record type.
- The batch can update up to ‌10,000 records in a single transaction, with visits having more preference than orders. Any remaining records are picked up during the next batch process run.
- The batch doesn't consider visits (the visit start date is later than the current date) and orders (the order start date is later than the current date) in the future.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_admin-264-0-0-production-enus/d2d6585b-a6be-4e90-b3bc-25cae53ca5a6/images/icon_example.png)

Example Here's the list of visits for the NTO Store 201 with CallDistributionSetting.

- Distribution Relevant CutOff Date as 30
- Distribution Relevant Count as 3

  
| Visit Status | Visit Start Date | Distribution Relevant |
| --- | --- | --- |
| Planned | Today + 5 | true |
| Planned | Today - 5 | true |
| In Progress | Today - 5 | true |
| Abandoned | Today - 5 | true |
| Completed | Today - 5 | true |
| Completed | Today - 5 | true |
| Planned | Today - 35 | true |
| In Progress | Today - 35 | true |
| Completed | Today - 35 | true |
| Completed | Today - 35 | true |

Run the CallOrderDistributionReOrgBatch batch. If you're using the Consumer Goods Cloud Managed package from Spring ’25, post the batch run, the Distribution Relevant field for visits is updated as listed.

   
| Visit Status | Visit Start Date | Distribution Relevant | Reason for distribution relevant |
| --- | --- | --- | --- |
| Planned | Today + 5 | true | Future visits aren't considered. |
| Planned | Today - 5 | true | Planned visits are distribution relevant after the cutoff date. |
| In Progress | Today - 5 | true | In Progress visits are distribution relevant after the cutoff date. |
| Abandoned | Today - 5 | false | Abandoned visits aren't distribution relevant. |
| Completed | Today - 5 | true | Completed visits are distribution relevant after the cutoff date (1\*) |
| Completed | Today - 5 | true | Completed visits are distribution relevant after the cutoff date (2\*) |
| Planned | Today - 35 | false | Planned visits aren't distribution relevant before the cutoff date. |
| In progress | Today - 35 | false | In Progress visits aren’t distribution relevant before the cutoff date. |
| Completed | Today - 35 | true | Completed visits are distribution relevant before the cutoff date if the count (total completed visits) < 3 (3\*) |
| Completed | Today - 35 | false | Completed visits aren't distribution relevant before the cutoff date if the count (total completed visits) < 3 (4\*) |

Here’s the pictorial representation of visits that are marked as distribution relevant for the NTO Store 201 post the batch run.

![visits marked as distribution relevant by call distribution order batch](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_admin-264-0-0-production-enus/d2d6585b-a6be-4e90-b3bc-25cae53ca5a6/consumer_goods_retail_admin/images/cg_retail_call_distribution_batch_ex.png)