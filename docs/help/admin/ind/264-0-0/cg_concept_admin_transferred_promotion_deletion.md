---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 695c5e7174c9ddbf1244d43f13bb9029289d113f2606680bd9b9b897053a4661
title: Deletion of a Transferred Promotion
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_concept_admin_transferred_promotion_deletion.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_concept_admin_transferred_promotion_deletion.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b139c5f1b57a274099fd52bdff88fbdb1306a31475bc12ecf8dc84a2e8ca1d28
description: When you delete a TPM promotion, the system automatically deletes the transferred RE promotion and its transferred tactic and tactic products. To prevent the deletion of the transferred RE promotion, configure a lock for deletion on the RE promotion.
products:
  - Consumer Goods
release: "264"
---
# Deletion of a Transferred Promotion

When you delete a TPM promotion, the system automatically deletes the transferred RE promotion and its transferred tactic and tactic products. To prevent the deletion of the transferred RE promotion, configure a lock for deletion on the RE promotion.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled</td></tr></tbody></table>

You can delete a transferred tactic from a TPM promotion that deletes the target RE promotion.

Considerations for deleting a transferred TPM promotion or transferred tactic in a TPM promotion:

- Post transfer, if the target RE promotion no longer matches the transfer conditions (TPM promotion outside the lead time and follow-up time), then the deletion of TPM promotion or tactic must not delete the RE promotion. However, if you select ‘Ignore Time When Deleting The Promotion’ as Yes (in the TPM promotion template), then the duration validation of the promotion is ignored and both the TPM and the RE promotions are deleted.
- You can’t delete a transferred RE promotion when there’s a deletion lock on the RE promotion (Lock Deletion is true).
- During deletion, any Salesforce file associations with the TPM and the RE promotions are removed.

#### See Also

- [Delete a Promotion](https://help.salesforce.com/s/articleView?id=ind.tpm_admin_task_delete_promotion.htm&type=5&language=en_US)