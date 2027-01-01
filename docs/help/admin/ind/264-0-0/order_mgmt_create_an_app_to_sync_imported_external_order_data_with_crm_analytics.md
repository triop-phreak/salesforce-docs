---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f5c10c1b71ecaa959cb1a2a756b9a0e8411df58b01b52e22220601b9fe28e08b
title: Create an App to Sync Imported External Order Data with CRM Analytics
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/order_mgmt_create_an_app_to_sync_imported_external_order_data_with_crm_analytics.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.order_mgmt_create_an_app_to_sync_imported_external_order_data_with_crm_analytics.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 57570d78527dd843e125db889dc43f70219fb4278297f6c0f31d885f24f5c741
description: If you created a remote connection to import your external order data into CRM Analytics, sync the data with CRM Analytics by creating an app by using the External Order Data template.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Create an App to Sync Imported External Order Data with CRM Analytics

If you created a remote connection to import your external order data into CRM Analytics, sync the data with CRM Analytics by creating an app by using the External Order Data template.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions of Communication Cloud with the Communication Cloud Intelligence, CRM for Comms Admin, and Order Management licenses</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d44560e70">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d44560e70 ">To create and manage CRM Analytics apps:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d44560e70 ">Manage CRM Analytics Templated Apps</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Analytics Studio**.
2. Click **Create**, and then select **App**.
3. Select **External Order Data**, and then click **Continue**.
4. Review the preview page, and then click **Continue**.
5. Choose whether you want to create an app or to use the settings from an existing app, and then click **Continue**.
    
    Analytics performs a compatibility check of the data in Salesforce.
    
    - If the compatibility check fails, follow the instructions in the error message to resolve the issues, and then try to create the app again.
    - If the compatibility check is completed successfully, click **Looks Good, Next**.
6. Select the external connection that you configured to import your company’s external order data into CRM Analytics.
7. Select an object that you configured for data sync as part of the external connection, and then click **Looks Good, Next**.
    
    This object is used to store the external order data.
8. To map and sync the external order data with CRM Analytics, select the fields of the object that store the external order data, and then click **Looks Good, Next**.
9. Enter a name for your app, and then click **Create**.
    
    The creation of the app takes a few minutes. When the process is complete, refresh the page to view your app.

The app generates a CRM Analytics dataset that stores the external order data. To view the dataset, go to the Datasets tab.