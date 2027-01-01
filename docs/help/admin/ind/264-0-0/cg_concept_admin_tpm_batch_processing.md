---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 035332a26992c4454992652b21bee57e0dcee55f64815ac65bd899bcb4c24e6e
title: Batch Processing
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_concept_admin_tpm_batch_processing.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_concept_admin_tpm_batch_processing.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1ff0777bc9fb4f36d79afdd12097a9071f2a7a3cbe3dfc0097f8aad85f212f31
description: Transfer promotions, tactics, tactic products, and files from Trade Promotion Management to Retail Execution in bulk by running or scheduling the PromotionTransferBatch process.
products:
  - Consumer Goods
release: "264"
---
# Batch Processing

Transfer promotions, tactics, tactic products, and files from Trade Promotion Management to Retail Execution in bulk by running or scheduling the PromotionTransferBatch process.

### Required Editions

Run the batch process via the developer console or schedule the batch process.

The batch process configuration name for the transfer process is ‘PromotionTransferBatch’.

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
    </table>

Schedule the promotion transfer batch per sales organization through an apex class by using the apex scheduler. Example: `cgcloud.PromotionTransferBatch('0001')`

Run the batch process with the sales organization of the TPM promotion and monitor its status in the Apex jobs section under Setup. After completion, you can view the batch summary on the Batch Run Status page or through the notifications for the configured admin user.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_important.png)

Important If the admin user isn't configured in the Sales Organization object, then an error message is shown during the batch run status.

Considerations for transfer of promotions through batch processing:

- The default batch size is 8.
- Only the updated promotions (TPM promotion’s version field value is greater than the value in the retail promotion’s last transfer version field) are picked for transfer.
- You can transfer a maximum of 20,000 promotions through a single batch.
- Promotions are picked in a round-robin manner when the number of promotions picked for transfer exceed the limit of 20,000. Promotions are processed in the sort order of SystemModstamp of the promotions. SystemModStamp is similar to the last modified date. Older promotions are processed first. The SystemModStamp of the last promotion processed by the batch is stored in the Last Run field. During the next batch run, the batch process processes the promotions where the SystemModStamp is after the Last Run. The promotion transfer batch doesn't pick promotions that are transfer-relevant when Last Run is after the promotion’s SystemModStamp.
- You can't schedule a promotion transfer batch through the schedule apex UI. Use the developer console to run it manually or schedule it.

The promotions transferred through a batch process are synced with the Consumer Goods Cloud offline mobile app based on the existing synchronization rules.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_note.png)

Note Make sure to run the PromotionAggregation batch process after the PromotionTransferBatch to prepare the Consumer Goods Cloud offline mobile app with the promotion data.

#### See Also

- [Apex Scheduler](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_scheduler.htm)