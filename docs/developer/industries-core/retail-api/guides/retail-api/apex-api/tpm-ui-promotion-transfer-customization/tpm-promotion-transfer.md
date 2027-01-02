---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 736ae9d6e9810b133adc4cc349176b8674bcf2a51c508efc71c3583bddb4d9ac
title: Promotion and Tactic Transfer Customization
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/apex-api/tpm-ui-promotion-transfer-customization/tpm-promotion-transfer.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/tpm-promotion-transfer.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0c1695089c898e5b1270da364acfa59b2efaa34e8cecf9eaba7651c59c15b5a0
products:
  - Consumer Goods
---

# Promotion and Tactic Transfer Customization

When you save a promotion in Trade Promotion Management (TPM), it triggers a transfer of the planned promotion to Retail Execution (RE). You can modify the saved promotion and its associated tactic or tactic product details before they get transferred by creating two different callable Apex classes as customization hooks.

-   **[Customize the Promotion Transfer Process](https://developer.salesforce.com/docs/industries/apex-api/tpm-ui-promotion-transfer-customization/promotion-transfer-apex-setup.md)**  


    To modify the promotion details being transferred, create a callable Apex class as a customization hook.

-   **[Customize the Tactic Transfer Process](https://developer.salesforce.com/docs/industries/apex-api/tpm-ui-promotion-transfer-customization/tactic-transfer-apex-setup.md)**  


    To modify the tactic details related to the promotion being transferred, create a callable Apex class as a customization hook.

-   **[Promotion and Tactic Transfer Customization Use Cases](https://developer.salesforce.com/docs/industries/apex-api/tpm-ui-promotion-transfer-customization/tactic-transfer-apex-save-customization.md)**  


    This section provides different Apex customization use cases for the promotion and tactic transfer process.

-   **[RE_PromotionTransfer Class](https://developer.salesforce.com/docs/industries/apex-api/re-promotion-transfer-class.md)**  


    The `RE_PromotionTransfer` Apex class provides programmatic access to the `RE_PromotionTransfer` sObject and its related sObjects.

-   **[RE_TacticTransfer Class](https://developer.salesforce.com/docs/industries/apex-api/re-tactic-transfer-class.md)**  


    The `RE_TacticTransfer` Apex class provides programmatic access to the `RE_TacticTransfer` sObject and its related sObjects.


