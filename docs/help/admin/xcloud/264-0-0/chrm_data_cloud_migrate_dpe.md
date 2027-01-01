---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 042f4ff94381ebc24668b15e12eb9e9da672de979575d8d0b6144ebbe630e204
title: Migrate an Existing Data Processing Engine Template to Data Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/chrm_data_cloud_migrate_dpe.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.chrm_data_cloud_migrate_dpe.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cd309998cf145f820e19677bebb858f6e3fa0d0f92f780760ffdcbb9eb7e454b
description: Migrating the existing Rebate Data Processing Engine (DPE) template to Data Cloud involves exporting the definition as a JSON file, modifying specific metadata tags to change the execution engine, and importing it back into the Salesforce environment as a Data Cloud-native DPE.
products:
  - Partner Cloud
  - Cross Cloud
  - Manufacturing
release: "264"
---
# Migrate an Existing Data Processing Engine Template to Data Cloud

Migrating the existing Rebate Data Processing Engine (DPE) template to Data Cloud involves exporting the definition as a JSON file, modifying specific metadata tags to change the execution engine, and importing it back into the Salesforce environment as a Data Cloud-native DPE.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

To migrate a DPE template to Data Cloud, complete these tasks in order.

1. [Export the Data Processing Engine Template](https://help.salesforce.com/s/articleView?id=xcloud.chrm_data_cloud_export_dpe_template.htm&release=264.0.0&type=5 "Export the JSON definition file from an existing CRMA-based Data Processing Engine (DPE) so that you have the configuration to modify for Data Cloud."): Export the JSON definition file from an existing CRMA-based DPE.
2. [Modify the JSON Configuration](https://help.salesforce.com/s/articleView?id=xcloud.chrm_data_cloud_modify_json_config.htm&release=264.0.0&type=5 "Update the keys in the exported Data Processing Engine (DPE) template JSON so that the definition targets Data Cloud instead of CRM Analytics."): Update specific structural parameters in the JSON configuration file via a text editor.
3. [Initialize the New Target Engine Container:](https://help.salesforce.com/s/articleView?id=xcloud.chrm_data_cloud_initialize_engine_container.htm&release=264.0.0&type=5 "Create a baseline target Data Processing Engine (DPE) definition that runs on Data Cloud. This container receives the modified JSON configuration that you import in the next step.") Configure a baseline target container within Salesforce Setup.
4. [Import the Structural Overrides:](https://help.salesforce.com/s/articleView?id=xcloud.chrm_data_cloud_import_structural_overrides.htm&release=264.0.0&type=5 "Upload the modified JSON file to the new engine container. The ingestion process parses the configuration and structures the Data Processing Engine (DPE) nodes automatically.") : Upload the modified JSON file to construct the nodes dynamically.
5. [Finalize and Verify the Migration: Finalize and verify the DPE runtime on Data Cloud.](https://help.salesforce.com/s/articleView?id=xcloud.chrm_data_cloud_finalize_verify.htm&release=264.0.0&type=5 "Confirm that the migrated Data Processing Engine (DPE) definition maps to Data Cloud objects, verify the Data Cloud execution badge, and activate the definition to finalize the migration.")

- **[Export the Data Processing Engine Template](https://help.salesforce.com/s/articleView?id=xcloud.chrm_data_cloud_export_dpe_template.htm&release=264.0.0&type=5)**  
    Export the JSON definition file from an existing CRMA-based Data Processing Engine (DPE) so that you have the configuration to modify for Data Cloud.
- **[Modify the JSON Configuration](https://help.salesforce.com/s/articleView?id=xcloud.chrm_data_cloud_modify_json_config.htm&release=264.0.0&type=5)**  
    Update the keys in the exported Data Processing Engine (DPE) template JSON so that the definition targets Data Cloud instead of CRM Analytics.
- **[Initialize the New Target Engine Container](https://help.salesforce.com/s/articleView?id=xcloud.chrm_data_cloud_initialize_engine_container.htm&release=264.0.0&type=5)**  
    Create a baseline target Data Processing Engine (DPE) definition that runs on Data Cloud. This container receives the modified JSON configuration that you import in the next step.
- **[Import the Structural Overrides](https://help.salesforce.com/s/articleView?id=xcloud.chrm_data_cloud_import_structural_overrides.htm&release=264.0.0&type=5)**  
    Upload the modified JSON file to the new engine container. The ingestion process parses the configuration and structures the Data Processing Engine (DPE) nodes automatically.
- **[Finalize and Verify the Migration](https://help.salesforce.com/s/articleView?id=xcloud.chrm_data_cloud_finalize_verify.htm&release=264.0.0&type=5)**  
    Confirm that the migrated Data Processing Engine (DPE) definition maps to Data Cloud objects, verify the Data Cloud execution badge, and activate the definition to finalize the migration.