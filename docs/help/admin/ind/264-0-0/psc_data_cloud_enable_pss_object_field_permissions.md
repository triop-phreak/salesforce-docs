---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4ac48dc1de2e1902359bdfc5454f7873b273650ab4ff62ddc8440ddff3d432c4
title: Enable Object and Field Permissions for Public Sector Objects
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_data_cloud_enable_pss_object_field_permissions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_data_cloud_enable_pss_object_field_permissions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 28fdff8f4ab150783a4321841cb181f6c23ed84a47e605f3eaa7034ad2eda31e
description: To ingest data from your Salesforce org with Public Sector Solutions into Data 360, add the View All Records and Read permissions for the Public Sector objects and fields to the Data Cloud Salesforce Connector permission set.
products:
  - Public Sector
release: "264"
---
# Enable Object and Field Permissions for Public Sector Objects

To ingest data from your Salesforce org with Public Sector Solutions into Data 360, add the View All Records and Read permissions for the Public Sector objects and fields to the Data Cloud Salesforce Connector permission set.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d22383e60">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d22383e60 ">To edit permission sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d22383e60 ">
              <p>View Setup and Configuration</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Manage Profiles and Permission
                Sets</p>
            </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/images/icon_note.png)

Note To use Data Governance features, grant permissions to the listed objects according to [Assign Data Access](https://help.salesforce.com/s/articleView?id=data.c360_a_dc_access.htm&language=en_US). If you have more than one data space, you must grant access to objects in each data space. Object names in non default data spaces follow the convention of <DataSpace Prefix>\_<Object Name>.

1. Log in to the Salesforce org that contains the objects and fields that you want to ingest into Data Cloud.
2. From Setup, in the Quick Find box, enter Permission, and then select **Permission Sets**.
3. Select the **Data Cloud Salesforce Connector** permission set.
4. Update the object settings for each object relevant to your use case.
    
    For a list of objects, see the data source objects in [Public Sector Data Streams and Data Mapping](https://help.salesforce.com/s/articleView?id=ind.psc_data_streams_data_mapping_list.htm&release=264.0.0&type=5 "The Public Sector data kits contain predefined data streams that map data model objects in Data 360 to similar objects in Public Sector. Data streams enable a flow of near real-time data from your Public Sector org to Data 360.").
    
    1. In the Apps section, click **Object Settings**.
    2. Click an object.
        
        For example, click **Account**.
    3. Click **Edit**.
    4. In Object Permissions, enable the **Read** and **View All Records** permissions.
    5. In Field Permissions, enable **Read Access** for each field.
    6. Save your changes.
5. Enable the system permissions to access the objects and capabilities that are relevant to your use case.
    
    For a complete list, see [System permissions](https://help.salesforce.com/s/articleView?id=ind.psc_data_cloud_system_permissions.htm&release=264.0.0&type=5 "In the Data Cloud Salesforce Connector permission set, enable the system permissions needed to access and ingest data from the Public Sector objects into Data Cloud.").
    
    1. For the Data Cloud Salesforce Connector permission set, in the System section, click **System Permissions**.
    2. Click **Edit**.
    3. Select the system permissions and save your changes.
        
        For example, for Talent Recruitment Management, select **Manage Recruiting and Hiring**.

- **[System Permissions for Public Sector Objects](https://help.salesforce.com/s/articleView?id=ind.psc_data_cloud_system_permissions.htm&release=264.0.0&type=5)**  
    In the Data Cloud Salesforce Connector permission set, enable the system permissions needed to access and ingest data from the Public Sector objects into Data Cloud.

#### See Also

- [Enable Object and Field Permissions to Access Salesforce CRM in Data Cloud](https://help.salesforce.com/s/articleView?id=data.c360_a_enable_user_permissions_external_salesforce_org.htm&type=5&language=en_US)