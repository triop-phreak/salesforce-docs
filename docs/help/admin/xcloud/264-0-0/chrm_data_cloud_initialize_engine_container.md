---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ce8dada6ef17937c56ce7f2986c2fa26fc5205337cffd48112de73ca10601cae
title: Initialize the New Target Engine Container
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/chrm_data_cloud_initialize_engine_container.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.chrm_data_cloud_initialize_engine_container.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8a6a4b883f06fc7866ad31525f09b70ca83cb0da61e9d08009f0e15732c2565a
description: Create a baseline target Data Processing Engine (DPE) definition that runs on Data Cloud. This container receives the modified JSON configuration that you import in the next step.
products:
  - Partner Cloud
  - Cross Cloud
  - Manufacturing
release: "264"
---
# Initialize the New Target Engine Container

Create a baseline target Data Processing Engine (DPE) definition that runs on Data Cloud. This container receives the modified JSON configuration that you import in the next step.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d35304e63">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d35304e63 ">To create a Data Processing Engine definition</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d35304e63 ">Customize Application AND Author Apex</td>

          </tr>
        </tbody>
      </table>

Modify the JSON configuration. See [Modify the JSON Configuration](https://help.salesforce.com/s/articleView?id=xcloud.chrm_data_cloud_modify_json_config.htm&release=264.0.0&type=5 "Update the keys in the exported Data Processing Engine (DPE) template JSON so that the definition targets Data Cloud instead of CRM Analytics.").

1. Return to the Salesforce Data Processing Engine setup homepage.
2. Click the **New** button in the upper-right corner.
3. In the New Data Processing Engine Definition wizard, configure the baseline parameters.
    1. For **Name**, enter your target definition name.
    2. For **API Name**, accept the generated value or enter a unique API name.
    3. For **Process Type**, select **Standard**.
    4. For **Description**, enter technical reference details as required.
4. Click **Next**.
5. For **Runtime Platform**, choose **Data Cloud**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-channel_revenue_mgmt-264-0-0-production-enus/e1aae3a3-d5b8-4769-83ab-f86a6670b993/images/icon_note.png)
    
    Note Don't choose CRM Analytics.
6. Click **Next**.
7. For **Runtime Execution Object Type**, select **Data Lake Object**.
8. Click **Done**.
    
    The target engine container is initialized in Data Cloud.

Next, import the structural overrides. See [Import the Structural Overrides](https://help.salesforce.com/s/articleView?id=xcloud.chrm_data_cloud_import_structural_overrides.htm&release=264.0.0&type=5 "Upload the modified JSON file to the new engine container. The ingestion process parses the configuration and structures the Data Processing Engine (DPE) nodes automatically.").