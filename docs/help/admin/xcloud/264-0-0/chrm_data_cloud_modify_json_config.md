---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a066f8986cceb42b6f11b9337b4165c59ac3d508908d6dbb6ad2413f65aab31a
title: Modify the JSON Configuration
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/chrm_data_cloud_modify_json_config.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.chrm_data_cloud_modify_json_config.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 556ebf6a2c7123769dcae2fcde4a99f37fe311c71be3b81884d3df7ff8ec5ebd
description: Update the keys in the exported Data Processing Engine (DPE) template JSON so that the definition targets Data Cloud instead of CRM Analytics.
products:
  - Partner Cloud
  - Cross Cloud
  - Manufacturing
release: "264"
---
# Modify the JSON Configuration

Update the keys in the exported Data Processing Engine (DPE) template JSON so that the definition targets Data Cloud instead of CRM Analytics.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

Export the DPE template. See [Export the Data Processing Engine Template](https://help.salesforce.com/s/articleView?id=xcloud.chrm_data_cloud_export_dpe_template.htm&release=264.0.0&type=5 "Export the JSON definition file from an existing CRMA-based Data Processing Engine (DPE) so that you have the configuration to modify for Data Cloud.").

1. In the exported JSON file, update these keys to change the execution platform from CRM Analytics to Data Cloud.
    
      
    | Key | Change From | Change To |
    | --- | --- | --- |
    | executionPlatformType | CRMA | CDP (Customer Data Platform / Data Cloud) |
    | executionPlatformObjectType | None | DataLakeObject |
    | status | Active | Inactive |
    | isTemplate | true | false |
2. Update the **label** value to a unique name that identifies the Data Cloud definition.
3. Save the JSON file.
    
    The template is configured to run on the Data Cloud Batch Transform engine.

Next, initialize the new target engine container. See [Initialize the New Target Engine Container](https://help.salesforce.com/s/articleView?id=xcloud.chrm_data_cloud_initialize_engine_container.htm&release=264.0.0&type=5 "Create a baseline target Data Processing Engine (DPE) definition that runs on Data Cloud. This container receives the modified JSON configuration that you import in the next step.").