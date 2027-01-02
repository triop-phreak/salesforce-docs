---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 841cc492c25ac6802342423541537d32dfe0e91f35525dc77e958008bcf70130
title: Accounting Subledger
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/public-sector-dev/guides/psc-api/psc-accounting-subledger.md
canonical_url: https://developer.salesforce.com/docs/industries/public-sector-dev/guide/psc-accounting-subledger.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1281b9d1b1ec7b3a48e8a854c8080105ca1eda7f9755da5f4ff16dd190889dce
products:
  - Public Sector
---

# Accounting Subledger

Public Sector uses Accounting Subledger to consolidate financial data between Salesforce and an accounting system. Find the reference in the Accounting Subledger Developer Guide.

The following list links to topics in the Accounting Subledger Developer Guide.

-   [Introduction to Accounting Subledger](https://developer.salesforce.com/docs/atlas.en-us.asl_dev_guide.meta/asl_dev_guide/asl_intro.htm)

    Give accounting teams neatly packaged financial CRM data for record-keeping.

-   [Accounting Subledger Data Model Overview](https://developer.salesforce.com/docs/atlas.en-us.asl_dev_guide.meta/asl_dev_guide/asl_data_model_overview.htm)

    Learn about the objects and relationships within the Accounting Subledger data model.

-   [Accounting Subledger Standard Objects](https://developer.salesforce.com/docs/atlas.en-us.asl_dev_guide.meta/asl_dev_guide/asl_standard_objects.htm)

    This section lists standard objects available for use with Accounting Subledger.

    -   [AccountingFieldMapping](https://developer.salesforce.com/docs/atlas.en-us.asl_dev_guide.meta/asl_dev_guide/sforce_api_objects_accountingfieldmapping.htm)

        Represents the custom field mappings used to populate transaction journal records with other Salesforce data. This object is available in API version 58.0 and later.

    -   [AccountingModelConfig](https://developer.salesforce.com/docs/atlas.en-us.asl_dev_guide.meta/asl_dev_guide/sforce_api_objects_accountingmodelconfig.htm)

        Represents settings for the accounting models used with Accounting Subledger. Accounting models are based on accounting sets, which include details about what accounting data is used and how. This object is available in API version 57.0 and later.

-   [Accounting Subledger Fields on Standard Objects](https://developer.salesforce.com/docs/atlas.en-us.asl_dev_guide.meta/asl_dev_guide/asl_fields_on_standard_objects.htm)

    This section lists Accounting Subledger fields available with standard Salesforce objects. These fields are available only in orgs where Accounting Subledger is enabled.

    -   [TransactionJournal](https://developer.salesforce.com/docs/atlas.en-us.asl_dev_guide.meta/asl_dev_guide/sforce_api_objects_transactionjournal.htm)

        Represents information about journal records. This object is available in API version 57.0 and later.

-   [Accounting Subledger Metadata Types](https://developer.salesforce.com/docs/atlas.en-us.asl_dev_guide.meta/asl_dev_guide/accountingsubledger_metadata_apis_parent.htm)

    This section lists metadata types available for use with Accounting Subledger. Metadata API enables you to access some types and feature settings that you can customize in the user interface.

    -   [Flow for Accounting Subledger](https://developer.salesforce.com/docs/atlas.en-us.asl_dev_guide.meta/asl_dev_guide/asl_flow_metadata_api.htm)

        Accounting Subledger exposes additional actionType values for the FlowActionCall Metadata type.

    -   [Settings](https://developer.salesforce.com/docs/atlas.en-us.asl_dev_guide.meta/asl_dev_guide/accounting_subledger_metadata_settings.htm)

        Represents the organization settings to control Accounting Subledger features.


