---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6fc5d077e95b08e2a901c24b03793c21c1ffadeecb0b75007da8bbd597cda283
title: Set Up Data 360 for Health Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_data_cloud_setup_for_health_cloud.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_data_cloud_setup_for_health_cloud.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 07893d82e388a14faee8eb8dc1fff36b554350c9d7ef73688607f896ab4d249c
description: Before you use the Health Cloud data kits and data model objects, complete the basic configurations required to work in Data 360. Set up Data 360, enable the required Health Cloud features, connect Data 360 to your Salesforce CRM org, and verify the SSOT version.
products:
  - Health
release: "264"
---
# Set Up Data 360 for Health Cloud

Before you use the Health Cloud data kits and data model objects, complete the basic configurations required to work in Data 360. Set up Data 360, enable the required Health Cloud features, connect Data 360 to your Salesforce CRM org, and verify the SSOT version.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud
                and Data 360</p>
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d40722e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d40722e66 ">To use Data Cloud:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d40722e66 ">Data Cloud Architect permission set</td>

          </tr>
        </tbody>
      </table>

1. Review and complete all the steps mentioned in the Salesforce Data 360 documentation.
    1. [Plan Your Data 360 Strategy](https://help.salesforce.com/s/articleView?id=data.c360_a_plan_data_strategy.htm&type=5&language=en_US).
    2. [Manage Data Cloud Users](https://help.salesforce.com/s/articleView?id=sf.c360_a_setup_user_setup_tasks.htm&type=5&language=en_US).
    3. [Manage Access with Data Cloud Permission Sets](https://help.salesforce.com/s/articleView?id=sf.c360_a_setup_permission_sets.htm&type=5&language=en_US).
    4. [About Data Spaces](https://help.salesforce.com/s/articleView?id=data.c360_a_data_spaces.htm&type=5&language=en_US).
    5. [Set Up a Salesforce Org CRM Connection](https://help.salesforce.com/s/articleView?id=data.c360_a_set_up_crm_connection.htm&type=5&language=en_US).
2. Enable the Health Cloud features required to access the data kits and their components.
    1. Go to Data Cloud Setup.
        
        If you don’t see this option, refresh your page, or log out and log back in with your admin user credentials.
    2. To enable Data Cloud, click **Get Started**.
        
        Setup can take a few minutes.
    3. Turn on Health Cloud features as required. For example, turn on Disease Surveillance from the Public Health Settings page to access the Disease Surveillance data kit.
3. Connect Data 360 to your Salesforce CRM org.
    1. In Data Cloud, click **Data Cloud Setup**.
    2. In the Quick Find box, enter Salesforce CRM, then click **Salesforce CRM**.
    3. Click **New**.
    4. To connect to the Salesforce org that has Data Cloud provisioned, click **Connect**.
    5. After you connect your Salesforce org, review the connection details.
        
        Your Salesforce org is now connected as a data source and data action target.
4. Verify the SSOT package version.
    1. From Setup, in the Quick Find box, enter Installed Packages, then select **Installed Packages**.
    2. Verify that the Salesforce Standard Data Model SSOT is version 1.162 or above.
        
        If the version is less than 1.162, contact your Salesforce account representative.