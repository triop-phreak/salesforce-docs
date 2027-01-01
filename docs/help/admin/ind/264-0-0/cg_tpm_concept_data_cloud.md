---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d82794ad4f47076b95e059d5605610c25cd260d8cd829cf21245f51053499691
title: Data Cloud for Consumer Goods Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_tpm_concept_data_cloud.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_tpm_concept_data_cloud.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 261accb74b2335743b0aaf5e2dee057928fefc9a3827447d8b48a3e382943736
description: Integrate Consumer Goods Cloud with Data Cloud to support account segmentation and give sales reps consumer insights and store-level product performance.
products:
  - Consumer Goods
release: "264"
---
# Data Cloud for Consumer Goods Cloud

Integrate Consumer Goods Cloud with Data Cloud to support account segmentation and give sales reps consumer insights and store-level product performance.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled</td></tr></tbody></table>

- **[Required Licenses](https://help.salesforce.com/s/articleView?id=ind.cg_tpm_data_cloud_licenses_and_permissions.htm&release=264.0.0&type=5)**  
    Before you integrate Consumer Goods Cloud with Data Cloud, ensure that you have the required licenses in Consumer Goods Cloud and Data Cloud
- **[Key Considerations for Consumer Goods Data Kit](https://help.salesforce.com/s/articleView?id=ind.cg_tpm_data_kit_considerations.htm&release=264.0.0&type=5)**  
    Consumer Goods Cloud supports these data kits to install data model objects into Data 360.
- **[Verify the SSOT Package Version in Data Cloud](https://help.salesforce.com/s/articleView?id=ind.cg_tpm_data_cloud_verify_ssot.htm&release=264.0.0&type=5)**  
    Single source of truth (SSOT) is a framework within Data Cloud designed to maintain the Salesforce Standard Data Model across various applications and data sources. After you install or upgrade to the latest SSOT, the latest data model objects (DMO) are available in the org.
- **[Add Data Cloud Salesforce Connector Permissions](https://help.salesforce.com/s/articleView?id=ind.cg_tpm_data_cloud_connector_permissions.htm&release=264.0.0&type=5)**  
    To ingest objects and fields into Data Cloud, add the View All Records and Read permissions to the Data Cloud Salesforce Connector permission set in your Salesforce org.
- **[Install the Consumer Goods Cloud Data Kit](https://help.salesforce.com/s/articleView?id=ind.cg_tpm_datakit_install.htm&release=264.0.0&type=5)**  
    Install the data kit package in your Salesforce org and deploy data streams to enable Consumer Goods Cloud data to flow into Data Cloud DMOs.
- **[Consumer Goods Cloud Data Model Objects](https://help.salesforce.com/s/articleView?id=ind.cg_tpm_data_cloud_mappings.htm&release=264.0.0&type=5)**  
    When you set up and Install the Consumer Goods Cloud Data Kit and deploy the data streams, you get access to data model objects (DMOs) as part of the SSOT package that’s automatically installed in your org.
- **[Set Up the Data Kit](https://help.salesforce.com/s/articleView?id=ind.cg_tpm_data_kit_set_up_new.htm&release=264.0.0&type=5)**  
    After you install a data kit package, deploy it to make its data streams, data model objects, and streaming data transforms available in your org.
- **[Segmentation](https://help.salesforce.com/s/articleView?id=ind.cg_tpm_concept_data_cloud_segmentation.htm&release=264.0.0&type=5)**  
    Create customer segments and optimize retail activities using data-driven insights from both B2B and B2C perspectives.
- **[Data Cloud One](https://help.salesforce.com/s/articleView?id=ind.cg_tpm_concept_data_cloud_one.htm&release=264.0.0&type=5)**  
    Data Cloud One connects your primary Salesforce org to a separate companion org. This connection lets users in the companion org view specific data model object data from the home org through shared data spaces, without needing a separate Data Cloud instance.