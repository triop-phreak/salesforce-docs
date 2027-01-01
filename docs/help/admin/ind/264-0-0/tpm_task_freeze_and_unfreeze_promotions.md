---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d863888bf67495b645f0a5cea305c1aea79a250d2a67949de90d3cca4fc20830
title: Freeze or Unfreeze Promotions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_task_freeze_and_unfreeze_promotions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_task_freeze_and_unfreeze_promotions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c9ba11300826e18d184cca64c0347687c84816b81e3f5c34c67654108548485c
description: Freeze a promotion to lock in its dynamically resolved product list before a cutoff date, or unfreeze it to resume automatic updates as master data changes.
products:
  - Consumer Goods
release: "264"
---
# Freeze or Unfreeze Promotions

Freeze a promotion to lock in its dynamically resolved product list before a cutoff date, or unfreeze it to resume automatic updates as master data changes.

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

Businesses sometimes need to finalize the list of products that are included in a promotion at a specific time. For example, a business rule can require the promotion details (including the eligible products) to be finalized two weeks before the start of the promotion. Use the Promotion Freeze feature to enforce this rule.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_note.png)

Note Freezing promotions affects only the dynamic resolution of the products that are included in the promotion. You must fine-tune your workflows and approval processes to ensure that other promotion functionalities work as expected even after you freeze the promotion.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_note.png)

Note

Although the Promotions page contains the Freeze and Unfreeze buttons, we recommend that individual projects use customized workflows or nightly processes to manage this aspect of the promotions.

When the Product Definition Policy of a promotion includes Dynamic, the system uses filters to determine promotion products.

This means that the products included in the promotion change dynamically with any change in the master data, such as a change in the product hierarchy or a change in the KAM status of any product.

1. From the App Launcher, find and select **Advanced Promotions**.
2. On the Advanced Promotions page, select the checkbox corresponding to the promotion that you want to freeze or unfreeze.
3. Click ￼![down arrow](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/consumer_goods_trade_promo/images/down_arrow.png) beside the Derive button, and then click **Freeze**.
    
    The system determines the list of promotion products for the final time based on the selected filters, and then finalizes the list.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_note.png)
    
    Note You can select only one promotion at a time.
4. Optionally, to make sure the condition calculation process is aligned with frozen promotions, set the **Maintenance** field of Tactic Condition Creation Definition records related to the promotion tactics to Freeze.
    
    This step is necessary when the tactic condition creation feature is enabled in promotion templates, tactic templates, and sales organizations, and the Condition Creation Definition Level on the tactic template is set to Tactic.

To revert the change, click Unfreeze.