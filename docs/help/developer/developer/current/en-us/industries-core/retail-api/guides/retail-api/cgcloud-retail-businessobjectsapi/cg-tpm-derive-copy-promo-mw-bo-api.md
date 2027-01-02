---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4e1d81eae68426e48a29589d0a5452e6034a5f1e56a3480cdfb38f17a1876db5
title: Derive and Copy Promotions with MetadataWizard and Business Object API
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/cgcloud-retail-businessobjectsapi/cg-tpm-derive-copy-promo-mw-bo-api.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/cg-tpm-derive-copy-promo-mw-bo-api.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 22999a0c8dbb618db4953be56864b18e40ec61ed6dc9206c42f98c78288d63ec
products:
  - Consumer Goods
---

# Derive and Copy Promotions with MetadataWizard and Business Object API

The Derive and Copy Promotion features use Metadata wizard and Business Object API. This allows complete customization of the UI Wizards, and the Derive and Copy Apex processes for promotions by leveraging MetadataWizard and Business Object API customization capabilities.

## Licensing

In order to use this feature, your users must have the TPM License.

## CGCloud System Configuration

To enable this feature, the required configuration records need to be created for your sales orgs. They can be created with the following Apex commands:

```
cgcloud.TPMSetupData.setupMetadataWizard('<sales org name>');
```

```
cgcloud.TPMSetupData.setupBOApi('<sales org name>');
```

## Details

When executing Derive or Copy functionalities, the system checks for the following conditions:

-   The selected promotion is a TPM Promotion
-   A BO API Workflow for Promotion, the user current Sales Org and for the operation exists
-   A MetadataWizard configuration, the user current Sales Org and for the operation exists

If the above conditions are met, the system will execute the Derive or Copy Process by using MetadataWizard and Business Object API. If the conditions are not met, the legacy wizards are used instead.

