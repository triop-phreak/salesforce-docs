---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f0f29657bbc72eae7ed2361e85cc76dbe44f1d65716fb7ab1e880a9ac16a38f4
title: TPM RE Product Resolution
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_concept_admin_tpm_re_product_resolution.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_concept_admin_tpm_re_product_resolution.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4d0d1bb0d288b542a24714bd5045adcfec0087c0293d74f1a0ad7b5380359e80
description: When a promotion transfers from Trade Promotion Management to Retail Execution, planning key resolution maps each TPM product to one or more RE product SKUs that share the same planning key.
products:
  - Consumer Goods
release: "264"
---
# TPM RE Product Resolution

When a promotion transfers from Trade Promotion Management to Retail Execution, planning key resolution maps each TPM product to one or more RE product SKUs that share the same planning key.

### Required Editions

The transfer of products from Trade Promotion Managament promotion to Retail Execution promotion is based on the identification of the source (TPM) and target (RE) products by using planning key resolution.

The transfer of products is possible where the TPM and the RE products have the same planning key and the product level is “Product”.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled</td></tr></tbody></table>

One source product can have multiple target products if the TPM product planning key is mapped to multiple RE products. You can update the Planning Key field for products on the Products page. You can also transfer multiple products from a single tactic at a time (each product configured with its planning key).

As TPM promotions are often planned for products at a higher level in the product hierarchy, each source product from TPM can result in the transfer of multiple lower-level product SKUs to the RE promotion.

Example:

The Chocolate Cookies product in a TPM promotion is transferred as three product SKUs in RE:

- Chocolate Cookies dark
- Chocolate Cookies strawberry
- Chocolate Cookies white

As a result, the target product mapping in RE must always be at the SKU level.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_note.png)

Note After the planning key resolution, the system validates the number of product SKUs to be transferred for a single promotion. If the result is more than 1000 product SKUs for a single RE promotion, then the system doesn't transfer the TPM promotion.

If you don't need product resolution during transfer for a specific sales org, you can skip it for that sales org by creating the `Skip_Transfer_Prodt_Resol_<salesOrg>` system setting with a value of true. Promotions from that sales org then transfer without any tactic products. For more information, see [Skip Product Resolution for a Sales Org](https://help.salesforce.com/s/articleView?id=ind.tpm_admin_product_resolution_sales_org_skip.htm&release=264.0.0&type=5 "If you don't need product resolution during transfer for a specific sales org, skip it by creating the Skip_Transfer_Prodt_Resol_<salesOrg> system setting for that org with a value of true. The system then transfers promotions from that sales org without any tactic products.").

To customize the transfer of the tactic product, either add, remove, or change the existing product fields or update the existing transfer logic by using customizable hooks.

- **[Transfer a Promotion with Tactic and Tactic Products](https://help.salesforce.com/s/articleView?id=ind.cg_task_admin_transfer_promotion_with_tactic_and_tacticproducts.htm&release=264.0.0&type=5)**  
    If tactic products exist for a transferable tactic and have a planning key mapping, then the tactic products get automatically transferred with the tactic during the promotion transfer.