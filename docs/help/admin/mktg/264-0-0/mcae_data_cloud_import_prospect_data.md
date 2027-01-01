---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 938ddbe18b315ed49fbfff4afcf7a3ab7137122bd1640a3ee21156c7847622b2
title: Ingest Prospect Data from Account Engagement into Data 360
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mcae_data_cloud_import_prospect_data.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mcae_data_cloud_import_prospect_data.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b060013eb1dcbdf3edaa11be1e996be7cccfc7999b40e0bcc1fbdbe37b72cf08
description: To ingest prospect data from Account Engagement into Data 360, configure permissions, create data streams, and then map the data streams to data model objects (DMOs).
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Ingest Prospect Data from Account Engagement into Data 360

To ingest prospect data from Account Engagement into Data 360, configure permissions, create data streams, and then map the data streams to data model objects (DMOs).

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with <span>Account Engagement</span></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d36548e76">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d36548e76 ">To edit permission sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d36548e76 ">System Administrator</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d36548e76 ">To configure <span>Data 360</span> and edit data
              streams:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d36548e76 "><span>Data 360</span> Architect</td>

          </tr>
        </tbody>
      </table>

Before you start, [connect Account Engagement to Data 360](https://help.salesforce.com/s/articleView?id=mktg.mcae_data_cloud_add_business_units.htm&language=en_US) and [set up a Salesforce Connection in Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_set_up_crm_connection.htm&language=en_US).

## Configure Permissions

To make prospect data visible in Data 360, make sure that the [Platform Integration User](https://help.salesforce.com/s/articleView?id=xcloud.security_platform_integration_user.htm&language=en_US) has object permissions for lead and contact fields.

1. From Setup, in the Quick Find box, enter Permission Sets.
2. Select the **Data Cloud Salesforce Connector** permission set, and click **Object Settings**.
3. Select **Contacts**, and click **Edit**.
4. Add read access to the Account Engagement fields (starting with `pi_`) that you want Data 360 to access.
5. Save your work.
6. Repeat this process for the Lead object.

## Create a Data Stream and Add Fields for the Contact and Lead Objects

1. In Data 360, [create](https://help.salesforce.com/s/articleView?id=data.c360_a_install_standard_data_bundles_powered_by_data_kits.htm&language=en_US) and [deploy](https://help.salesforce.com/s/articleView?id=data.c360_a_deploy_a_salesforce_crm_bundle_to_a_data_space.htm&language=en_US) a data stream using the Sales Data bundle within the Salesforce CRM connected source. When creating your data stream, choose the default options.
    
    If you’ve already deployed a data stream for the Contact and Lead objects, you don’t need to deploy a new data stream, and you can continue to the next step.
2. On the Data Streams tab, select the Salesforce CRM data stream for contacts.
3. Click **Add Source Fields** and select the Account Engagement fields that you want to add to your data stream.
4. Save your work.
5. Repeat this process for the Lead object.

## Map Account Engagement Data to Data Model Objects

1. In Data 360, on the Data Streams tab, select the Salesforce CRM data stream for contacts.
2. Under Data Mapping, click **Review**.
3. To create a mapping connection, select the data lake object (DLO) field to map, and then click the related data model object (DMO) field. You can select an object from your data model or add a custom object.
    
    A confirmation appears with an arrow connecting the fields.
4. To pull Data 360 segment membership into Account Engagement, create a custom field in your DMO with these values, and map the Contact ID to that field.
    1. For Field Label, enter Account Engagement Integration ID.
    2. For Field API Name, use Account\_Engagement\_Integration\_ID.
    3. For Data Type, select **Text**.
5. Save your work.
6. Repeat these steps for the Leads data stream.

You can now use these DMOs to drive calculated insights and create segments in Data 360.