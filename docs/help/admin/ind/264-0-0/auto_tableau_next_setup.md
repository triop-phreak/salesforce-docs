---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dce770b3b115ddcee95dc07402276742b654d60a2a18c7218b4d781e0fd76cb8
title: Set up Tableau Next Analytics Dashboards
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_tableau_next_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_tableau_next_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2904d68a669551324cf5e73878549adb4390586689d26ae8eeca981886c4ad18
description: Use the App Hub interface to verify organization readiness and deploy the pre-built analytics dashboards.
products:
  - Automotive
release: "264"
---
# Set up Tableau Next Analytics Dashboards

Use the App Hub interface to verify organization readiness and deploy the pre-built analytics dashboards.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with the Agentforce for Automotive Cloud Add-on License</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d71702e71">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d71702e71 ">To setup the Automotive Insights app and assign permissions to users:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d71702e71 ">
              <ul>
                <li>Tableau Next Admin</li>

                <li>Data Cloud Architect</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d71702e71 ">To view the Automotive Insights dashboards:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d71702e71 ">
              <ul>
                <li>Tableau Next Limited Consumer</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

Before beginning the installation, ensure your organization meets the following technical requirements:

- Data Cloud: Must be fully provisioned and configured. See [Ingest External Automotive Data into Data Cloud](https://help.salesforce.com/s/articleView?id=ind.auto_data_cloud_ingest_data.htm&type=5&language=en_US).
- Customer 360 (C360): The standard C360 data model must be installed. See [Turn On Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_setup_provision.htm&type=5&language=en_US).
- Data Assets: The Automotive Data Kit and Data Model Objects (DMOs) for Automotive must be deployed. Make sure to enable read access for all fields in these objects. For detailed steps, see [Configure Basic Settings for the Automotive Cloud Data Kit](https://help.salesforce.com/s/articleView?id=ind.auto_data_cloud_setup_prereqs.htm&type=5&language=en_US).

## Map Data Streams

1. From App Launcher, search for and select **Data Cloud**.
2. Go to the Data Streams tab.
3. Select **OpportunityLineItem\_Home**.
4. In the Data Mapping section, click **Review**.
5. Map the fields as shown below.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><tbody><tr class=""><th style="vertical-align:top;" headers="d71702e201-option" id="d71702e205">OpportunityLineItem_Home</th><td style="vertical-align:top;" headers="d71702e201-desc d71702e205">Opportunity Product</td></tr><tr class=""><th style="vertical-align:top;" headers="d71702e201-option" id="d71702e214">CreatedBy</th><td style="vertical-align:top;" headers="d71702e201-desc d71702e214">Created By</td></tr><tr class=""><th style="vertical-align:top;" headers="d71702e201-option" id="d71702e223">CreatedDate</th><td style="vertical-align:top;" headers="d71702e201-desc d71702e223">Created Date</td></tr><tr class=""><th style="vertical-align:top;" headers="d71702e201-option" id="d71702e232">Description</th><td style="vertical-align:top;" headers="d71702e201-desc d71702e232">Description</td></tr><tr class=""><th style="vertical-align:top;" headers="d71702e201-option" id="d71702e241">Id</th><td style="vertical-align:top;" headers="d71702e201-desc d71702e241">Opportunity Product Id (Primary Key)</td></tr><tr class=""><th style="vertical-align:top;" headers="d71702e201-option" id="d71702e251">Name</th><td style="vertical-align:top;" headers="d71702e201-desc d71702e251">Name</td></tr><tr class=""><th style="vertical-align:top;" headers="d71702e201-option" id="d71702e260">Opportunity</th><td style="vertical-align:top;" headers="d71702e201-desc d71702e260">Opportunity</td></tr><tr class=""><th style="vertical-align:top;" headers="d71702e201-option" id="d71702e269">PricebookEntry</th><td style="vertical-align:top;" headers="d71702e201-desc d71702e269">Pricebook Entry</td></tr><tr class=""><th style="vertical-align:top;" headers="d71702e201-option" id="d71702e278">Product2</th><td style="vertical-align:top;" headers="d71702e201-desc d71702e278">Product</td></tr><tr class=""><th style="vertical-align:top;" headers="d71702e201-option" id="d71702e287">Quantity</th><td style="vertical-align:top;" headers="d71702e201-desc d71702e287">Product Quantity</td></tr><tr class=""><th style="vertical-align:top;" headers="d71702e201-option" id="d71702e296">SortOrder</th><td style="vertical-align:top;" headers="d71702e201-desc d71702e296">Sort Order</td></tr><tr class=""><th style="vertical-align:top;" headers="d71702e201-option" id="d71702e306">TotalPrice</th><td style="vertical-align:top;" headers="d71702e201-desc d71702e306">Total Price Amount</td></tr></tbody></table>
6. Similarly, navigate to the AssetMilestone\_Home data stream, and map the name field as shown below.
    
    |  |  |
    | --- | --- |
    | AssetMilestone\_Home | Asset Milestone |
    | Name | Name |

## Install the App

1. From Setup, enter App Hub in the Quick Find box, then select **App Hub** under Templated Apps.
2. Search for and select **Tableau Next App for Automotive**.
3. Enable the required features and assign the requisite permission sets to users.
4. Run the Org pre-checks to automatically verify your Data Cloud and C360 configurations.
5. Once the pre-checks are successful, click **Install** on the Install Automotive Dashboards step.
6. Follow the wizard prompts to install the templated dashboards and metrics.
7. After installation, manage the application and data refreshes via the App Hub on the Automotive Insights app.

For details, refer [Tableau Next Considerations, Guidelines, and Limits](https://help.salesforce.com/s/articleView?id=analytics.tua_limits_and_guidelines.htm&type=5&language=en_US).