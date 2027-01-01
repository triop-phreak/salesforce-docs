---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: db067d2cfd8b275a02571f7b04473a1eae35c185c40cd915c56062ca87b8f1b4
title: Set Up Data 360 for Connected Assets in Manufacturing Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_st_set_up_data_cloud_for_connected_assets.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_st_set_up_data_cloud_for_connected_assets.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 878fe01171fe6df695fc1d9c1426299972a0c9ec5e9f2bd916a090b97d9a86ae
description: Data Cloud for Connected Assets ingests asset usage and operations data from systems such as telematics providers, harmonizes it in a standard data model, and lets you analyze metrics such as asset lifetime value and case load.
products:
  - Manufacturing
release: "264"
---
# Set Up Data 360 for Connected Assets in Manufacturing Cloud

Data Cloud for Connected Assets ingests asset usage and operations data from systems such as telematics providers, harmonizes it in a standard data model, and lets you analyze metrics such as asset lifetime value and case load.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Manufacturing Cloud and Data 360</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d61651e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d61651e72 ">To set up Data 360 for Connected Assets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d61651e72 ">Data Cloud Admin permission set in the Data 360 org</td>

          </tr>
        </tbody>
      </table>

**Use case:** A manufacturer brings daily runtime hours and fault counts for every installed compressor into Data Cloud, and service managers compare uptime and service cost across customer sites and models.

1. Set up Data 360, connect it to your Salesforce org, verify the Salesforce Standard Data Model version, and give Data Cloud access to the objects and fields that you ingest.
    
    See [Set Up Data Cloud for Connected Assets](https://help.salesforce.com/s/articleView?id=xcloud.ca_dcv_prerequisites.htm&type=5&language=en_US).
2. Ingest Connected Assets data into Data Cloud.
    
    See [Ingestion of Connected Assets Data into Data Cloud](https://help.salesforce.com/s/articleView?id=xcloud.ca_dcv_ingest_data.htm&type=5&language=en_US).
3. Review the Connected Assets data model objects.
    
    See [Connected Assets Data Model Objects](https://help.salesforce.com/s/articleView?id=xcloud.ca_dcv_dmos.htm&type=5&language=en_US).
4. Install the Asset Management Starter data kit.
    
    See [Asset Management Starter Data Kit for Connected Assets](https://help.salesforce.com/s/articleView?id=xcloud.ca_dc_datakit_asset_management_starter.htm&type=5&language=en_US).
5. Visualize Data 360 metrics for connected assets.
    
    See [Data Cloud Metrics Visualization for Connected Assets](https://help.salesforce.com/s/articleView?id=xcloud.ca_datacloudmetricsvisualisation.htm&type=5&language=en_US).

#### See Also

- [Set Up Connected Assets in Manufacturing Cloud](https://help.salesforce.com/s/articleView?id=ind.mfg_connected_assets.htm&type=5&language=en_US)
- [Data Cloud Experiences for Connected Assets](https://help.salesforce.com/s/articleView?id=xcloud.ca_setup_workflow.htm&type=5&language=en_US)