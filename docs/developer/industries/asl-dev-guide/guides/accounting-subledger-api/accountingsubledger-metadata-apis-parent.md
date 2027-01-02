---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d78fe6709cb26e15f442539cd6b5ff2e2c45c68d4e93b2dbdd5d52f879787757
title: Accounting Subledger Metadata Types
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/asl-dev-guide/guides/accounting-subledger-api/accountingsubledger-metadata-apis-parent.md
canonical_url: https://developer.salesforce.com/docs/industries/asl-dev-guide/guide/accountingsubledger-metadata-apis-parent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: baa45f762cf8badb37165d078c0e2fd4027f80330c7ea1a494e215fed12f746f
products:
  - Accounting Subledger
---

# Accounting Subledger Metadata Types

This section lists metadata types available for use with Accounting Subledger. Metadata API enables you to access some types and feature settings that you can customize in the user interface.

|Required Editions|
|-----------------|
|Available in: Lightning Experience in **Performance**, **Enterprise**, **Developer**, and **Unlimited** editions that have Accounting Subledger enabled.|

-   [AccountingFieldMapping](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_accountingfieldmapping.htm)

    Represents the accounting field mappings to organize your data and bring it to ledger entry records.

-   [AccountingModelConfig](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_accountingmodelconfig.htm)

    Represents the mapping of the financial data model to a logical data model and configuration for the generation of Transaction Journal records.

-   [Flow](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_visual_workflow.htm)

    Represents the metadata associated with a flow that encompasses the flow's structure, logic, and run-time behavior.

    -   [Flow for Accounting Subledger](https://developer.salesforce.com/docs/industries/asl-dev-guide/guide/asl-flow-metadata-api.md)

        Accounting Subledger exposes additional actionType values for the FlowActionCall Metadata type.

-   [Settings](https://developer.salesforce.com/docs/industries/asl-dev-guide/guide/accounting-subledger-metadata-settings.md)

    Represents the organization settings related to a feature.

    -   [AccountingSettings](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_accountingsettings.htm)

        Represents the settings for the Accounting Subledger feature.


**See Also**  


-   [*Metadata API Developer Guide:* Understanding Metadata API](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_intro.htm)

