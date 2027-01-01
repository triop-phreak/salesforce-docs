---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 96c79e6d1548393b190011a65cc927cbad7725ccca0c8907f7c4aab2bfffb5cc
title: Set Up Data 360 for Life Sciences Cloud for Customer Engagement
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_customer_engagement_data_360_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_customer_engagement_data_360_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8440e2607e3785ce1b837e065cfbdce9d12e58bf43073a3c5548e2333505a3a1
description: Before you use the Life Sciences Data Kit, complete the basic configurations required to work in Data 360. Set up Data 360, enable the required Life Sciences Cloud for Customer Engagement features, connect Data 360 to your Salesforce CRM org, and verify the SSOT version.
products:
  - Life Sciences
release: "264"
---
# Set Up Data 360 for Life Sciences Cloud for Customer Engagement

Before you use the Life Sciences Data Kit, complete the basic configurations required to work in Data 360. Set up Data 360, enable the required Life Sciences Cloud for Customer Engagement features, connect Data 360 to your Salesforce CRM org, and verify the SSOT version.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, Data 360, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d179205e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d179205e69 ">To use Data Cloud:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d179205e69 ">Data Cloud Architect permission set</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d179205e69 ">To use Life Sciences Cloud:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d179205e69 ">Health Cloud Starter permission set</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d179205e69 ">To set up Life Sciences Cloud for Customer Engagement features:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d179205e69 ">Life Sciences Commercial Admin permission set</td>

          </tr>
        </tbody>
      </table>

The LSC Data Kit installation in a Data Cloud One (DC1) companion org setup involves configuring both the Home Org and Companion Org with proper licenses, permissions, and connections.

1. Review and complete all the steps listed in the Salesforce Data 360 documentation.
    1. [Plan Your Data 360 Strategy](https://help.salesforce.com/s/articleView?id=data.c360_a_plan_data_strategy.htm&type=5&language=en_US).
    2. [Manage Data 360 Users](https://help.salesforce.com/s/articleView?id=data.c360_a_setup_walkthrough.htm&type=5&language=en_US).
    3. [About Data Spaces](https://help.salesforce.com/s/articleView?id=data.c360_a_data_spaces.htm&type=5&language=en_US).
    4. [Set Up a Salesforce Org CRM Connection](https://help.salesforce.com/s/articleView?id=data.c360_a_set_up_crm_connection.htm&type=5&language=en_US).
2. In the Home org, enable the Life Sciences Cloud for Customer Engagement features required to access the data kits and their components.
    1. Go to Data Cloud Setup.
        
        If you don’t see this option, refresh your page, or log out and log back in with your admin user credentials.
    2. To enable Data Cloud, click **Get Started**.
        
        Setup can take a few minutes.
    3. [Turn on Life Sciences Cloud for Customer Engagement features](https://help.salesforce.com/s/articleView?id=ind.lsc_customer_engagement_get_org_ready.htm&release=264.0.0&type=5 "Complete tasks before you install the Life Sciences Cloud for Customer Engagement managed package in your org. The package installation process fails when you don’t complete these prerequisite tasks.").
3. Connect Data 360 to your Salesforce CRM org.
    1. In Data Cloud, click **Data Cloud Setup**.
    2. In the Quick Find box, enter Salesforce CRM, then click **Salesforce CRM**.
    3. Click **New**.
    4. To connect to the Salesforce org that has Data Cloud provisioned, click **Connect**.
    5. After you connect your Salesforce org, review the connection details.
        
        Your Salesforce org is now connected as a data source and data action target.
4. In the Home Org Setup, enable Content Link related permissions.
    1. From Setup, in the Quick Find box, find and select **Permission Sets**.
    2. Select the **Data Cloud Salesforce Connector** permission set.
    3. Click **App Permissions**.
    4. Search for and select the **Query Non Vetoed Files** and **Allow View Knowledge** permissions.
    5. Save your changes.
    6. From Setup, find and select **General Settings** under Salesforce Files.
    7. Verify that **Enable Files to be ingested into Data Cloud** is selected.
5. Ensure that your users have Read, View All Fields, and View All Records access to all objects included in the data kit. See [Enable Object and Field Permissions for CRM Connections](https://help.salesforce.com/s/articleView?id=data.c360_a_crm_enable_object_and_field_permissions.htm&type=5&language=en_US).
6. Enable the system permissions required to deploy data from the data kit.
    1. From Setup, in the Quick Find box, enter Permission, and then select **Permission Sets**.
    2. Select the **Data Cloud Salesforce Connector** permission set.
    3. Click **System Permissions**.
    4. Search for and enable these permissions: **Manage Outcomes**, **Product Inventory Operations User**, **Manage Life Sciences Activity Plan**, **Life Sciences Next Best User**, **Gives users access to Customer Engagement features**, and **Manage Industries Visit**.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)
        
        Note Manage Industries Visit is required to deploy the Key Account Management bundle, which includes the Assessment Task object.
7. Assign the Data Cloud Admin and Life Science Commercial licenses to the System Administrator profile. See [Enable a Permission Set License for the Admin](https://help.salesforce.com/s/articleView?id=ind.admin_wave_perms.htm&type=5&language=en_US).
8. Verify the SSOT package version.
    1. From Setup, in the Quick Find box, enter Installed Packages, then select **Installed Packages**.
    2. Verify that the Salesforce Standard Data Model SSOT version is 1.68 or higher.
9. In the Companion Org Setup, initialize Data Cloud Companion Data Streams.
    1. From Setup, go to Salesforce CRM and select the designated Companion Org from the dropdown.
    2. Choose the appropriate Data Space for the integration.
    3. Click **Import** to automatically create the required data streams and associated data model for the Companion Org.