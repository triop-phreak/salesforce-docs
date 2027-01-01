---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a71b4016e74eb1386afe04d8e99311ba91f033758c882255f956fa1d5d379ad4
title: Import the Structural Overrides
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/chrm_data_cloud_import_structural_overrides.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.chrm_data_cloud_import_structural_overrides.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cb523b0233ca2259cc04da3019be8803d55123ce6ab5b3b8b91abba150e91ff1
description: Upload the modified JSON file to the new engine container. The ingestion process parses the configuration and structures the Data Processing Engine (DPE) nodes automatically.
products:
  - Partner Cloud
  - Cross Cloud
  - Manufacturing
release: "264"
---
# Import the Structural Overrides

Upload the modified JSON file to the new engine container. The ingestion process parses the configuration and structures the Data Processing Engine (DPE) nodes automatically.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

Initialize the new target engine container. See [Initialize the New Target Engine Container](https://help.salesforce.com/s/articleView?id=xcloud.chrm_data_cloud_initialize_engine_container.htm&release=264.0.0&type=5 "Create a baseline target Data Processing Engine (DPE) definition that runs on Data Cloud. This container receives the modified JSON configuration that you import in the next step.").

1. Inside the newly created blank visual canvas builder, locate the action control bar.
2. Click the **Upload** button.
3. In the **Upload Data Processing Engine Definition** modal, click **Upload Files** or drag and drop your modified JSON configuration file.
4. Select the file and click **Open**, and then click **Upload**.
    
    The ingestion process parses the JSON configuration and structures the processing nodes automatically.

Next, finalize and verify the migration. See [Finalize and Verify the Migration](https://help.salesforce.com/s/articleView?id=xcloud.chrm_data_cloud_finalize_verify.htm&release=264.0.0&type=5 "Confirm that the migrated Data Processing Engine (DPE) definition maps to Data Cloud objects, verify the Data Cloud execution badge, and activate the definition to finalize the migration.").