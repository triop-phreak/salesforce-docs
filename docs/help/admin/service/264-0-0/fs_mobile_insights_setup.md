---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4bd39c7b747bc2641fd6be1a62d9f70f958899e4c599856de09292631142e939
title: Set Up Field Service Mobile Insights
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/fs_mobile_insights_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.fs_mobile_insights_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0e1e2ef9625cdaaa3c3a6f0ae5328c3c6e758a37a02abc3ce2eb90d6d077e9e3
description: Turn your Field Service mobile app data into clear, actionable intelligence so you can optimize operations in the field.
products:
  - Field Service
release: "264"
---
# Set Up Field Service Mobile Insights

Turn your Field Service mobile app data into clear, actionable intelligence so you can optimize operations in the field.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;language=en_US" target="_blank">Data 360 edition availability</a>.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Requires the Agentforce for Field Service license. For purchasing options, contact your Salesforce account executive.</td></tr></tbody></table>

Before you start the configuration, make sure that your environment meets the setup requirements.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:66.66666666666666%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d178678e70">Org Type</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d178678e73">Requirements</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Org Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d178678e70 ">Home org (the hub)</td>

            <td data-label="Requirements" class="slds-cell-wrap" style="vertical-align:top;" headers="d178678e73 ">Provision a Data 360 license.</td>

          </tr>
          <tr class="">
            <td data-label="Org Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d178678e70 ">Companion org (the spoke)</td>

            <td data-label="Requirements" class="slds-cell-wrap" style="vertical-align:top;" headers="d178678e73 ">
              <ul>
                <li>Provision a Data Cloud One license.</li>

                <li>Establish a connection between the Home org and the Companion org.</li>

                <li>Verify that the connection status is Active and the companion connection
                  status is Succeeded.</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

![Companion connection details in Data 360 Setup, with a connection status of Active and a companion sync status of Succeeded](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/go_mobile_insights_data360.png)

## Complete Setup in Salesforce Go

Open the Field Service Mobile Insights setup from Salesforce Go.

1. In Setup, select **Salesforce Go**.
2. Search for `Field Service`.
3. Select the tile for your environment.
    - In the Home org (the hub), select **Field Service Mobile Insights for Home Org**.
    - In the Companion org (the spoke), select **Field Service Mobile Insights for Companion Org**.
4. Select **Get Started**.
    
    ![Field Service Mobile Insights for Home org setup page in Salesforce Go](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/go_mobile_insights.png)

## Assign User Permissions

Give the right team members access to your mobile insights.

To manage access the traditional way, select the **Go to Setup** shortcut on the assignment page to use standard permission sets or permission set groups.

1. Under Manage Users, select **Manage**.
2. Select a permission set. Select the appropriate tab to assign either Tableau Next Limited Consumer (for read-only access to freemium apps) or Data 360 User.
3. To locate your users, use the Users filter to switch between **All** and **Assigned** users.
4. To grant access, select the checkbox next to each user's name and then **Assign**.
    
    Monitor the dashboard counter to track the available license seats.

## Install and Turn on the App

Install the app directly within the org that you're configuring.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_important.png)

Important To avoid setup issues, don't select the Companion org connection while the installation is running in the Home Org.

1. Under Install and Enable Field Service Mobile Insights, select **Manage**.
2. Connect your data source.
    
    - **Salesforce Connection** (Home org only): Keep the default selection, `SalesforceDotCom_Home`. Don't change this setting. This field doesn't appear in the Companion org.
    - **Data Space**: Select your target data space. The default data space is pre-selected. Unless you explicitly want Home org data available in the Companion org's dashboard, don't select a Companion org-specific data space during the Home org installation.
    - **Timeline**: Under Work Days, select the days that your mobile team actively works. This setting keeps your Daily Active User metrics accurate by excluding weekends and scheduled days off.
3. Enter the installation details.
    
    - **App Name**: Enter a unique name for this installation instance.
    - **Description**: Add helpful context, such as the installation date, version, or target business unit.
    - **Log Level**: Adjust the logging detail level as needed for troubleshooting.

## Sync Your Mobile Metrics (Home Org Only)

To sync your app versions and device models, finish your setup by running batch data transforms. You can run them as needed or configure an automated schedule.

1. Select a sync method. Select **Incremental** mode (default) to process only new data, or **Full** mode for a complete refresh.
2. In Data 360, go to **Data Transforms**. Find and activate both the **All App Versions** and **All Device Models** transforms for your instance.
3. Monitor the job status in Data 360 until both transforms show **Success**.

For more configuration details, see [Sync Your Mobile Metrics: Run Your Mobile Batch Data Transform](https://help.salesforce.com/s/articleView?id=service.fs_run_bdt_for_mobile_insights.htm&release=264.0.0&type=5 "Complete the setup of Mobile Insights by running batch data transforms to sync and activate your application versions and device models data.").