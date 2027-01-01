---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 185d3e5950326c33ac19119d85a418b942069caf87ed97cc109a9f3f45856c18
title: TPM Promotion Integration with RE
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_concept_admin_tpm_promotion_integration_with_re.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_concept_admin_tpm_promotion_integration_with_re.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 101950ec757a3bb5fb6a0282756b7b554d1d275fd2cb88cf5d810e87175ec408
description: TPM promotions marked as transfer-relevant automatically recreate as sellable RE promotions, either through UI triggers or a batch process, with logic you can customize via hooks.
products:
  - Consumer Goods
release: "264"
---
# TPM Promotion Integration with RE

TPM promotions marked as transfer-relevant automatically recreate as sellable RE promotions, either through UI triggers or a batch process, with logic you can customize via hooks.

### Required Editions

The system automatically recreates a sellable promotion in RE when TPM promotions are marked as transferrable (Is Transfer Relevant as Yes in the promotion template). Transfer promotions asynchronously through the triggers on the user interface or transfer the promotions in bulk through a batch process. Plan and automatically transfer TPM promotions to RE in a specific phase.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled</td></tr></tbody></table>

When you transfer a promotion, you transfer the promotion with the tactic, tactic products, and files of the promotion. See [Promotion Transfer Relevant Fields](https://help.salesforce.com/s/articleView?id=ind.cg_reference_admin_transfer_relevant_fields.htm&release=264.0.0&type=5 "During the promotion transfer process, the system identifies and copies data of the transfer relevant fields from Trade Promotion Management promotion to Retail Execution promotion.") for details on the fields transferred from TPM to RE during the promotion transfer process. Any changes in the source TPM promotions are reflected in the target RE promotion.

The promotion transfer process also transfers any Salesforce files linked in the TPM promotion to the retail promotion. Similar to how it’s in a TPM promotion, the system creates a link to the content file in the RE promotion.

​​You can transfer TPM promotions as RE promotions in the same sales organization or a different sales organization. Transfer of promotions to the same sales organization can happen when the customer and product hierarchies are harmonized between TPM and RE promotion. To transfer the TPM promotion to a different customer or product hierarchy in RE, use another sales organization.

The transferred RE promotion can interact with other retail processes. The transferred RE promotions are synchronized to the offline app based on the existing synchronization rules and made available in the mobile app to drive other retail processes such as surveys and order taking. An HQ manager can link the transferred RE promotions to activities or sales folders. Moreover, the Key Account Manager can analyze the feedback about the store's participation in the promotion or the store’s compliance with the promotion.

You can adjust the out-of-the-box promotion transfer logic. By adding customizable hooks to the promotion transfer process, you can customize the business logic or the promotion fields transferred to RE.

Extensibility examples:

- Addition of additional standard or custom attributes.
- Removal of preconfigured attributes.
- Creation of multiple RE promotions out of a single TPM promotion with multiple tactics (one RE promotion per TPM tactic).
- Implementation of a logic to transfer the customer sets (based on a custom TPM implementation).

To configure and manage promotion integration between Trade Promotion Management and Retail Execution, see these topics:

- **[Considerations for Promotion Transfer](https://help.salesforce.com/s/articleView?id=ind.cg_reference_admin_considerations_promotion_transfer.htm&release=264.0.0&type=5)**  
    The promotion transfer process is a unidirectional process and happens only from Trade Promotion Management to Retail Execution.
- **[Transfer a Promotion with a Tactic](https://help.salesforce.com/s/articleView?id=ind.cg_task_admin_transfer_promotion_with_tactic.htm&release=264.0.0&type=5)**  
    Mark a TPM promotion template, its tactic template, and a tactic as transferrable, then edit the source promotion so a corresponding sellable promotion is created and kept in sync in RE.
- **[TPM RE Product Resolution](https://help.salesforce.com/s/articleView?id=ind.cg_concept_admin_tpm_re_product_resolution.htm&release=264.0.0&type=5)**  
    When a promotion transfers from Trade Promotion Management to Retail Execution, planning key resolution maps each TPM product to one or more RE product SKUs that share the same planning key.
- **[Skip Product Resolution for a Sales Org](https://help.salesforce.com/s/articleView?id=ind.tpm_admin_product_resolution_sales_org_skip.htm&release=264.0.0&type=5)**  
    If you don't need product resolution during transfer for a specific sales org, skip it by creating the Skip\_Transfer\_Prodt\_Resol\_<salesOrg> system setting for that org with a value of true. The system then transfers promotions from that sales org without any tactic products.
- **[Add Files in the Related List for a TPM Promotion](https://help.salesforce.com/s/articleView?id=ind.cg_task_admin_addfiles_relatedlist_tpmpromotion.htm&release=264.0.0&type=5)**  
    The promotion transfer process transfers any Salesforce files linked in the TPM promotion to the retail promotion. Similar to a TPM promotion, the system creates a link to the content file in the RE promotion.
- **[Configurations for Multiple Tactic Templates as Transfer-Relevant](https://help.salesforce.com/s/articleView?id=ind.tpm_admin_tactic_template_transfer_relevant_configure.htm&release=264.0.0&type=5)**  
    Marking multiple tactic templates as transfer-relevant controls which template's tactics transfer to Retail Execution, unless you enable Allow\_Multi\_Template\_Transfer to transfer from more than one.
- **[Batch Processing](https://help.salesforce.com/s/articleView?id=ind.cg_concept_admin_tpm_batch_processing.htm&release=264.0.0&type=5)**  
    Transfer promotions, tactics, tactic products, and files from Trade Promotion Management to Retail Execution in bulk by running or scheduling the PromotionTransferBatch process.
- **[Deletion of a Transferred Promotion](https://help.salesforce.com/s/articleView?id=ind.cg_concept_admin_transferred_promotion_deletion.htm&release=264.0.0&type=5)**  
    When you delete a TPM promotion, the system automatically deletes the transferred RE promotion and its transferred tactic and tactic products. To prevent the deletion of the transferred RE promotion, configure a lock for deletion on the RE promotion.
- **[Promotion Integration Configuration Fields](https://help.salesforce.com/s/articleView?id=ind.cg_reference_admin_add_fields_to_standard_layout.htm&release=264.0.0&type=5)**  
    When you upgrade the managed package, all promotion integration configuration fields aren’t part of the standard layout. Enable the Trade Promotion Management to Retail Execution promotion integration feature by adding the configuration fields to the standard layout.
- **[Promotion Transfer Relevant Fields](https://help.salesforce.com/s/articleView?id=ind.cg_reference_admin_transfer_relevant_fields.htm&release=264.0.0&type=5)**  
    During the promotion transfer process, the system identifies and copies data of the transfer relevant fields from Trade Promotion Management promotion to Retail Execution promotion.

#### See Also

- [Salesforce Files](https://help.salesforce.com/s/articleView?id=experience.collab_salesforce_files_parent.htm&type=5&language=en_US)
- [Considerations for Promotion Transfer](https://help.salesforce.com/s/articleView?id=ind.cg_reference_admin_considerations_promotion_transfer.htm&release=264.0.0&type=5 "The promotion transfer process is a unidirectional process and happens only from Trade Promotion Management to Retail Execution.")
- [TPM Promotion and Tactic Transfer Customization](https://developer.salesforce.com/docs/atlas.en-us.retail_api.meta/retail_api/tpm_promotion_transfer.htm)