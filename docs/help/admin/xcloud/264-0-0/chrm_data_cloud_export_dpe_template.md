---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e1d05b5d31ba8e2eb224a3fdd9ee60b3022c0a08985b788fc5c5e5408e81ec8c
title: Export the Data Processing Engine Template
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/chrm_data_cloud_export_dpe_template.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.chrm_data_cloud_export_dpe_template.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5904f4337b2982caf43c539310ffef683d33d350418fd25d50d4b0d5832aa705
description: Export the JSON definition file from an existing CRMA-based Data Processing Engine (DPE) so that you have the configuration to modify for Data Cloud.
products:
  - Partner Cloud
  - Cross Cloud
  - Manufacturing
release: "264"
---
# Export the Data Processing Engine Template

Export the JSON definition file from an existing CRMA-based Data Processing Engine (DPE) so that you have the configuration to modify for Data Cloud.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d19452e63">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d19452e63 ">To export a Data Processing Engine template</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d19452e63 ">Customize Application </td>

          </tr>
        </tbody>
      </table>

1. Navigate to Salesforce Setup.
2. In the Quick Find box, search for and select **Data Processing Engine**.
3. Under **All Data Processing Engine Definitions**, locate your CRMA-based template.
4. Click the DPE definition name to open the visual builder canvas interface.
5. In the builder top action bar, click the **Download** button (represented by an underline-arrow icon).
6. Save the generated .json file to your local file system. The default name format is \[Your\_DPE\_Name\].json.
    
    You have the template JSON ready to modify for Data Cloud.

Next, modify the JSON configuration. See [Modify the JSON Configuration](https://help.salesforce.com/s/articleView?id=xcloud.chrm_data_cloud_modify_json_config.htm&release=264.0.0&type=5 "Update the keys in the exported Data Processing Engine (DPE) template JSON so that the definition targets Data Cloud instead of CRM Analytics.").