---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 79c6aef4f309f2d6ec58ff29692b916d433cc946db5c85bb4ec8820088b7d174
title: Set Up the Data 360 Managed Package for Salesforce Spiff
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/spiff_data_cloud_set_up.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.spiff_data_cloud_set_up.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 62046f9eca9f8282a35dac9112820b4014d4d1add048a954b26b98bb629c2cf9
description: Set up Salesforce Spiff to sync with Data 360.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# Set Up the Data 360 Managed Package for Salesforce Spiff

Set up Salesforce Spiff to sync with Data 360.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for an additional cost in: <strong>Professional</strong> Edition with Web Services API Enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d91804e87">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d91804e87 ">To sync Spiff with <span>Data 360</span>:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d91804e87 ">
              <p>A Spiff <a href="https://help.salesforce.com/s/articleView?id=sales.spiff_users_roles_and_permissions.htm&amp;release=264.0.0&amp;type=5" title="Give users the appropriate level of access so they can be successful in Salesforce Spiff, and enforce the principle of least privilege. Assign a default role to each user, or create custom roles with access to specific Spiff functionality.">user role</a> with this permission turned on.</p>
              <p style="margin-bottom:0;">Company Settings: Manage</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d91804e87 ">To manage a data stream in <span>Data 360</span>:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d91804e87 ">(Salesforce) Data Cloud Architect permission set</td>

          </tr>
        </tbody>
      </table>

1. Enable Data 360 in Salesforce. If Data 360 has already been installed, proceed to step 2.
    1. From Setup, in the Quick Find box, enter Data Cloud Setup, and then click **Get Started**.
    2. Follow the instructions. The setup takes at least 15 minutes to complete.
2. Authenticate the Data 360 connection.
    
    This step must be completed even if you have previously authenticated a Salesforce connector.
    
    1. From the Admin menu, select **Settings**.
    2. In Reporting, go to **Data Cloud Sync** and click **Authenticate with Data Cloud** (1).
    3. In the Allow Access? window, click **Allow**.
    4. When authentication is successful, click **Verify connection** (2).
        
        After the connection is verified, you can continue.
3. Install the managed package.
    1. Click **Install package** (3).
        
        ![Install the Data 360 package in Spiff.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_performance_management-264-0-0-production-enus/053220ce-17b4-4fe0-a7c3-b8dcfb15df84/sales_performance_management/images/spiff/spiff_data_cloud_install_package.png)
    2. In the Salesforce login window enter your Salesforce credentials and click **Log In**.
    3. Select **Install for Admins Only** and click **Install**.
        
        An Install in Progress message is displayed. Sometimes a timeout error is displayed. However, the installation continues. After installation is completed, a confirmation email is sent notifying you if the installation was successful.
4. Create a data stream in Data 360.
    1. From the App Launcher in Salesforce, go to **Data Cloud**.
    2. On the Data Streams Tab, click **New**.
    3. Click **Installed Data Kits and Packages**, and then click **Next**.
    4. Select the Data Stream **acon-commission\_statement\_value**, where `acon` is an abbreviation for Analytics Connector, and then click **Next**.
        
        ![New data stream for Data 360](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_performance_management-264-0-0-production-enus/053220ce-17b4-4fe0-a7c3-b8dcfb15df84/sales_performance_management/images/spiff/spiff_data_cloud_new_datastream_deploy.png)
    5. Click **New Connector**.
    6. Create a connector with the name acon.
        
        ![New connector.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_performance_management-264-0-0-production-enus/053220ce-17b4-4fe0-a7c3-b8dcfb15df84/sales_performance_management/images/spiff/spiff_data_cloud_new_connector.png)
    7. Click **Save** and then click **Next**.
        
        ![New data stream created](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_performance_management-264-0-0-production-enus/053220ce-17b4-4fe0-a7c3-b8dcfb15df84/sales_performance_management/images/spiff/spiff_data_cloud_new_datastream_2.png)
    8. Click **Next**.
        
        ![Deploy the new data stream.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_performance_management-264-0-0-production-enus/053220ce-17b4-4fe0-a7c3-b8dcfb15df84/sales_performance_management/images/spiff/spiff_data_cloud_new_datastream_deploy.png)
    9. Click **Deploy**.
        
        The newly created connector appears in External Integrations in Data Cloud Setup under Ingestion API.
        
        ![New connector in Ingestion API](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_performance_management-264-0-0-production-enus/053220ce-17b4-4fe0-a7c3-b8dcfb15df84/sales_performance_management/images/spiff/spiff_data_cloud_acon.png)
        
        The newly created data kit appears in Developer Tools in Data Cloud Setup under Data Kits.
        
        A new data stream, a new Data Lake Object (DLO), and a new Data Model Object (DMO) also appear.
5. Click **Verify Installation**. If no error is displayed, the data stream has been configured correctly.
6. Turn on **Reporting Data Sync to Data Cloud**.
    1. From the Admin menu, select **Settings**.
    2. In Reporting, go to Data Cloud Sync and turn on **Enable Reporting Data Sync to Data Cloud**.
        
        ![Enable Reporting Data Sync to Data Cloud in Spiff.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_performance_management-264-0-0-production-enus/053220ce-17b4-4fe0-a7c3-b8dcfb15df84/sales_performance_management/images/spiff/spiff_data_cloud_enable_reporting.png)

Choose fields to connect to Data 360 by clicking **Review data fields** or by going to Configuration in the Reporting tab.

After you set up the Data 360 connection, visualize data in Tableau or CRM Analytics by creating statement and obligation reports in those tools. See [Create Tableau Reports with Salesforce Spiff Data in Data 360](https://help.salesforce.com/s/articleView?id=sales.spiff_data_cloud_tableau.htm&release=264.0.0&type=5 "Visualize Salesforce Spiff statement and obligation data in Tableau after you sync Spiff commission data into Data 360.") and [Create CRM Analytics Pivot Tables with Salesforce Spiff Data in Data 360](https://help.salesforce.com/s/articleView?id=sales.spiff_data_cloud_crma.htm&release=264.0.0&type=5 "Visualize Salesforce Spiff statement and obligation data in CRM Analytics after you sync Spiff commission data into Data 360.").