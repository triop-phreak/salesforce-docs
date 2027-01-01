---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 87235d613dcc941b368ad717ba7eab5f2805bff7cf53414d3c9ea3b6b2751150
title: Configure Settings Before Using Data 360 for Manufacturing Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_datacloud_prerequisites.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_datacloud_prerequisites.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5a71446c8341a8bccc42c6fba1d0b10999a9e9de1c39883f4be7dc254ddfa6fa
description: Before you use the Manufacturing data kit and the Manufacturing Cloud data model objects, complete the basic setup required to work in Data 360. You must set up Data 360, enable the required Manufacturing Cloud features, connect Data 360 to your Salesforce CRM org, and configure the security permissions.
products:
  - Manufacturing
release: "264"
---
# Configure Settings Before Using Data 360 for Manufacturing Cloud

Before you use the Manufacturing data kit and the Manufacturing Cloud data model objects, complete the basic setup required to work in Data 360. You must set up Data 360, enable the required Manufacturing Cloud features, connect Data 360 to your Salesforce CRM org, and configure the security permissions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d79372e84">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d79372e84 ">To use <span>Data 360</span> for Manufacturing Cloud:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d79372e84 ">
              <p>Salesforce org: Manufacturing Cloud</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Data Cloud org: Data Cloud Admin</p>
            </td>

          </tr>
        </tbody>
      </table>

1. Review and complete all the steps mentioned in the Salesforce Data 360 documentation.
    1. [Plan Your Data 360 Data Strategy](https://help.salesforce.com/s/articleView?id=data.c360_a_plan_data_strategy.htm&type=5&language=en_US).
    2. [Manage Data 360 Users](https://help.salesforce.com/s/articleView?id=data.c360_a_data_access_levels_setting.htm&type=5&language=en_US).
    3. [Manage Access with Data 360 Permission Sets](https://help.salesforce.com/s/articleView?id=data.c360_a_userpermissions.htm&type=5&language=en_US).
    4. [Manage Data Spaces](https://help.salesforce.com/s/articleView?id=data.c360_a_data_spaces.htm&type=5&language=en_US).
    5. [Set Up the Salesforce CRM Connector](https://help.salesforce.com/s/articleView?id=data.c360_a_set_up_crm_connection.htm&type=5&language=en_US).
2. Enable the features required to access the data kit and its components.
    1. Go to **Data Cloud Setup**.
        
        If you don’t see this option, refresh your page, or log out and log back in with your admin user credentials.
    2. To enable Data 360, click **Get Started**.
        
        Setup can take a few minutes.
    3. Turn on Manufacturing Cloud features as required.
        
        You must enable the features that allow access on all objects used for calculated insights and data streams. See [Enable Features for Manufacturing Cloud](https://help.salesforce.com/s/articleView?id=ind.mfg_enable_features.htm&release=264.0.0&type=5 "Turn on settings in Setup to enable Manufacturing Cloud features. To get started with certain features, you must set up some prerequisites and additional configurations.").
3. Connect Data 360 to your Salesforce CRM org.
    1. In Data 360, click **Data Cloud Setup**.
    2. In the Quick Find box, enter Salesforce CRM, then click **Salesforce CRM**.
    3. Click **New**.
    4. To connect to the Salesforce org that has Data 360 provisioned, click **Connect**.
    5. After you connect your Salesforce org, review the connection details.
        
        Your Salesforce org is now connected as a data source and data action target.
4. Verify the SSOT package version.
    1. From Setup, in the Quick Find box, enter Installed Packages, then select **Installed Packages**.
    2. Verify that the Salesforce Standard Data Model SSOT is version 1.40 or later.
        
        If the version is earlier than 1.29, contact your Salesforce account representative.
5. Set up object and field permissions
    1. Log in to the Salesforce org that contains the objects and fields that you want to ingest into Data 360.
    2. From Setup, in the Quick Find box, enter Permission Sets, and then select **Permission Sets**.
    3. Find and select **Data Cloud Salesforce Connector Integration**.
    4. Click **System Permissions**.
    5. Click **Edit**.
    6. Find and select the required Manufacturing Cloud system permissions.
        
        You must enable the system permissions that allow access on all objects used for calculated insights and data streams.
    7. Save your changes.
    8. Click **Permission Set Overview**.
    9. Click **Object Settings**.
    10. Click on the name of the object for which you want to give access.
    11. Click **Edit**.
    12. In Object Permissions, enable Read and View All Records permissions.
    13. In Field Permissions, enable Read Access for each field.
    14. Save your changes.
    15. Complete these steps for all Manufacturing Cloud objects and objects that are used in the predefined data streams and calculated insights.