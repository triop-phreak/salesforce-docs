---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ff94c7cf7452e1b32bf34dbbd82de22777313387e51015495db47b4144475698
title: Set Up Data Cloud for Global Promotions Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/global_promotions_management_setup_data_cloud_kit_components.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.global_promotions_management_setup_data_cloud_kit_components.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 71d52b1fbf3b13afc758424420167eb404cdeedc2ef2ee9a5be7d55cc69aa589
description: Install the Global Promotions Management data stream bundle to send data from Global Promotions Management objects to Data Cloud.
products:
  - Marketing
release: "264"
---
# Set Up Data Cloud for Global Promotions Management

Install the Global Promotions Management data stream bundle to send data from Global Promotions Management objects to Data Cloud.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>,&nbsp;<strong>Unlimited</strong>, and&nbsp;<strong>Developer</strong>&nbsp;Editions with Real-Time Offer Management and Data Cloud</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d17982e67">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d17982e67 ">To set up Data Cloud:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d17982e67 ">Data Cloud Architect permission set</td>

          </tr>
        </tbody>
      </table>

Data Cloud contains a list of unmapped DMOs for Global Promotions Management objects. After you install the data stream bundle, DLOs with field mappings are added to Data Cloud and associated with their corresponding DMOs.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-real_time_offer_management-264-0-0-production-enus/3de1e6f1-c2af-42fc-92e6-b7ccb393f1a5/images/icon_note.png)

Note To use Data Governance features, grant permissions to the listed objects per your chosen policy according to [Assign Data Access](https://help.salesforce.com/s/articleView?id=data.c360_a_dc_access.htm&language=en_US). If you have more than one data space, you must grant access to objects in each data space. Object names in non default data spaces follow the convention of <DataSpace Prefix>\_<Object Name>.

1. If it's not automatically provisioned, manually enable Data Cloud in the Salesforce org.
    
    See [Turn On Data Cloud](https://help.salesforce.com/s/articleView?id=data.c360_a_setup_provision.htm&language=en_US).
2. Install the data stream bundle.
    
    - If you have a Real-Time Offer Management license, install the **Global Promotions Management** bundle.
    - If you have access only to Global Promotions Management, install the **Global Promotions Management Basic** bundle.
    
    See [Create a Salesforce CRM Data Stream](https://help.salesforce.com/s/articleView?id=data.c360_a_create_crm_data_stream.htm&type=5&language=en_US).
3. Provide the Data Cloud Salesforce Connector permission set Read and View All Records access to the Global Promotions Management objects for which preconfigured data streams are provided.
    
    See [Enable Object and Field Permissions to Access Salesforce CRM in Data Cloud](https://help.salesforce.com/s/articleView?id=data.c360_a_enable_user_permissions_external_salesforce_org.htm&language=en_US).

#### See Also

- [_Salesforce Help_: Set Up a Data Cloud One Companion Connection](https://help.salesforce.com/s/articleView?id=data.c360_a_companion_connection_setup.htm&language=en_US)