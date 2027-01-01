---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dddd566a20862725ea4521bcb4b0b8515d3457853380a2ff52ca4dc3bdd3086b
title: Set Up Data 360 for Referral Marketing
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/referral_setup_segment_prerequisites.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.referral_setup_segment_prerequisites.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 39963ffaccc60ab76630fd228cf2394784971048383991e1c1d2a373100cc72d
description: Enable the flow of near real-time data about advocates, referrals, referral promotions, products, and rewards from Referral Marketing objects to Data 360 with preconfigured data streams. The data streams automatically map the data to Referral Marketing data model objects (DMOs) and their corresponding data lake objects (DLOs) in Data 360.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Set Up Data 360 for Referral Marketing

Enable the flow of near real-time data about advocates, referrals, referral promotions, products, and rewards from Referral Marketing objects to Data 360 with preconfigured data streams. The data streams automatically map the data to Referral Marketing data model objects (DMOs) and their corresponding data lake objects (DLOs) in Data 360.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>,&nbsp;<strong>Performance</strong>, <strong>Unlimited</strong>, and&nbsp;<strong>Developer</strong>&nbsp;Editions with Referral Marketing and <span>Data 360</span></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d27538e83">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d27538e83 ">To set up <span>Data 360</span>:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d27538e83 "><span>Data Cloud Architect</span> permission set</td>

          </tr>
        </tbody>
      </table>

1. If it's not automatically provisioned, manually enable Data 360 in the org.
    
    See [Turn On Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_setup_provision.htm&language=en_US).
2. Install the Salesforce CDP CRM Loyalty standard data bundle.
    
    See [Install Standard Data Bundles Powered by Data Kits](https://help.salesforce.com/s/articleView?id=data.c360_a_install_standard_data_bundles_powered_by_data_kits.htm&language=en_US).
3. Enable the required permissions in the Provide the Data Cloud Salesforce Connector permission set.
    1. Provide Read and View All Records access to the Referral Marketing objects for which preconfigured data streams are provided.
        
        See [Referral Marketing Data Kit Components](https://help.salesforce.com/s/articleView?id=mktg.referral_setup_data_cloud_kit_components.htm&release=264.0.0&type=5 "The Referral Marketing data kit includes a data stream bundle that helps your company send data from Referral Marketing to Data 360. The kit also includes data model objects (DMOs) and data lake objects (DLOs) that are specific to Referral Marketing. When you install the data kit, it adds field mappings and associates the DLOs with their corresponding DMOs.") and [Enable Object and Field Permissions to Access Salesforce CRM in Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_enable_user_permissions_external_salesforce_org.htm&language=en_US).
    2. Enable the Manage Referral Record system permission.
        
        See [Enable User Permissions in Permission Sets](https://help.salesforce.com/s/articleView?id=platform.perm_sets_app_perms.htm&type=5&language=en_US).
4. Create data streams for the Referral Marketing objects by using the Referral Marketing data bundle.
    
    See [Create a Salesforce CRM Data Stream](https://help.salesforce.com/s/articleView?id=data.c360_a_create_crm_data_stream.htm&language=en_US).

#### See Also

- [_Salesforce Help_: Set Up a Data Cloud One Companion Connection](https://help.salesforce.com/s/articleView?id=data.c360_a_companion_connection_setup.htm&language=en_US)