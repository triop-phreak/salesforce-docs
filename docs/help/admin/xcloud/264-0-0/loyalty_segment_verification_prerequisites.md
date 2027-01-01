---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 99172503fe118831e7856b17ee2c33a7337f308200c593277c4801c01281d759
title: Set Up Data Cloud for Loyalty Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/loyalty_segment_verification_prerequisites.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.loyalty_segment_verification_prerequisites.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 78f7a682a471bfafae5049ddf4ce81a46c49771b4f3004259614b0463bb7231d
description: Enable the flow of near real-time data about loyalty programs and its members from Loyalty Management to Data Cloud with preconfigured data streams. The data streams automatically map the data to Loyalty Management data model objects (DMOs) and their corresponding data lake objects (DLOs) in Data Cloud.
products:
  - Loyalty Management
release: "264"
---
# Set Up Data Cloud for Loyalty Management

Enable the flow of near real-time data about loyalty programs and its members from Loyalty Management to Data Cloud with preconfigured data streams. The data streams automatically map the data to Loyalty Management data model objects (DMOs) and their corresponding data lake objects (DLOs) in Data Cloud.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Loyalty Management - Growth or Loyalty Management - Advanced and Data Cloud</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d35157e72">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d35157e72 ">To set up Data Cloud:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d35157e72 ">Data Cloud Architect permission set</td>

          </tr>
        </tbody>
      </table>

1. If it's not automatically provisioned, manually enable Data Cloud in the org.
    
    See [Turn On Data Cloud](https://help.salesforce.com/s/articleView?id=data.c360_a_setup_provision.htm&language=en_US).
2. Install the Salesforce CDP CRM Loyalty standard data bundle.
    
    See [Install Standard Data Bundles Powered by Data Kits](https://help.salesforce.com/s/articleView?id=data.c360_a_install_standard_data_bundles_powered_by_data_kits.htm&language=en_US).
3. To use Salesforce CDP CRM Loyalty standard data bundle, assign Data Cloud permission sets accordingly.
    
    See [Data 360 Standard Permission Sets](https://help.salesforce.com/s/articleView?id=data.c360_a_userpermissions.htm&type=5&language=en_US)
4. In the companion org, provide the Data Cloud Salesforce Connector permission set Read and View All Records access to the objects for which preconfigured data streams are provided for your Loyalty Management license.
    
    See [Enable Object and Field Permissions to Access Salesforce CRM in Data Cloud](https://help.salesforce.com/s/articleView?id=data.c360_a_enable_user_permissions_external_salesforce_org.htm&language=en_US) and [Loyalty Management Data Kit Components](https://help.salesforce.com/s/articleView?id=xcloud.loyalty_data_cloud_bundle.htm&language=en_US).
5. Create data streams for the objects using the data bundle that corresponds to your Loyalty Management license.
    
    See [Create a Salesforce CRM Data Stream](https://help.salesforce.com/s/articleView?id=data.c360_a_create_crm_data_stream.htm&language=en_US).

#### See Also

- [_Salesforce Help_: Set Up a Data Cloud One Companion Connection](https://help.salesforce.com/s/articleView?id=data.c360_a_companion_connection_setup.htm&language=en_US)