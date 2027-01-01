---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ba4b86ce52fb2e91aafdd7df7648575ceb2acaa5d9726f62bda2c7767359fef9
title: Create a Package to Connect Marketing Cloud Engagement Business Unit to Global Promotions Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/global_promotions_management_setup_mc_org_connection_connected_app.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.global_promotions_management_setup_mc_org_connection_connected_app.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4f2f07cf6fe8597e3a52693b135c76388598e343846702eee2be9c74e7c168ea
description: Global Promotions Management and Marketing Cloud Engagement are two different instances. To connect an Engagement business unit with Global Promotions Management, create a package in the business unit that you want to connect. The package consists of the scope of the connection and the API integration details required to connect Global Promotions Management with the business unit.
products:
  - Marketing
release: "264"
---
# Create a Package to Connect Marketing Cloud Engagement Business Unit to Global Promotions Management

Global Promotions Management and Marketing Cloud Engagement are two different instances. To connect an Engagement business unit with Global Promotions Management, create a package in the business unit that you want to connect. The package consists of the scope of the connection and the API integration details required to connect Global Promotions Management with the business unit.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Marketing Cloud</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d14687e52">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d14687e52 ">To create a package in Engagement:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d14687e52 ">Marketing Cloud Administrator role</td>

          </tr>
        </tbody>
      </table>

To connect Global Promotions Management with multiple business units, create a package in each business unit that you want to connect. If the business units that you connect to roll up to a parent business unit, create a package in the parent business unit. When you connect a parent business unit with Global Promotions Management, the parent unit’s child business units are automatically connected with Global Promotions Management.

1. Log in to your Engagement org.
2. Ensure that you are in the business unit that you want to connect.
3. From Setup, in the Quick Find box, enter Installed Packages, and then select **Installed Packages**.
4. Click **New**.
5. Enter the name and description of your package.
6. Save your changes.
7. Click **Add Components**.
8. Select **API Integration** and click **Next**.
9. Select **Server-to-Server** and click **Next**.
10. In Scope, select these options:
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><tbody><tr class=""><th style="vertical-align:top;" headers="d14687e164-option" id="d14687e168">Email</th><td style="vertical-align:top;" headers="d14687e164-desc d14687e168">Read, Write, Send</td></tr><tr class=""><th style="vertical-align:top;" headers="d14687e164-option" id="d14687e177">Documents and Images</th><td style="vertical-align:top;" headers="d14687e164-desc d14687e177">Read, Write</td></tr><tr class=""><th style="vertical-align:top;" headers="d14687e164-option" id="d14687e186">Saved Content</th><td style="vertical-align:top;" headers="d14687e164-desc d14687e186">Read, Write</td></tr><tr class=""><th style="vertical-align:top;" headers="d14687e164-option" id="d14687e195">Automations</th><td style="vertical-align:top;" headers="d14687e164-desc d14687e195">Read, Write, Execute</td></tr><tr class=""><th style="vertical-align:top;" headers="d14687e164-option" id="d14687e204">Journeys</th><td style="vertical-align:top;" headers="d14687e164-desc d14687e204">Read, Write, Execute, Activate/Stop/Pause/Resume/Send/Schedule, Delete</td></tr><tr class=""><th style="vertical-align:top;" headers="d14687e164-option" id="d14687e214">Audiences</th><td style="vertical-align:top;" headers="d14687e164-desc d14687e214">Read, Write</td></tr><tr class=""><th style="vertical-align:top;" headers="d14687e164-option" id="d14687e223">List and Subscribers</th><td style="vertical-align:top;" headers="d14687e164-desc d14687e223">Read, Write</td></tr><tr class=""><th style="vertical-align:top;" headers="d14687e164-option" id="d14687e232">Market Audience</th><td style="vertical-align:top;" headers="d14687e164-desc d14687e232">Create, View, Update, Delete</td></tr><tr class=""><th style="vertical-align:top;" headers="d14687e164-option" id="d14687e241">Market Audience Member</th><td style="vertical-align:top;" headers="d14687e164-desc d14687e241">Create, View, Update, Delete</td></tr><tr class=""><th style="vertical-align:top;" headers="d14687e164-option" id="d14687e250">Marketing Cloud Connect</th><td style="vertical-align:top;" headers="d14687e164-desc d14687e250">Read, Write, Send</td></tr><tr class=""><th style="vertical-align:top;" headers="d14687e164-option" id="d14687e259">Data Extensions</th><td style="vertical-align:top;" headers="d14687e164-desc d14687e259">Read, Write</td></tr><tr class=""><th style="vertical-align:top;" headers="d14687e164-option" id="d14687e269">File Locations</th><td style="vertical-align:top;" headers="d14687e164-desc d14687e269">Read, Write</td></tr><tr class=""><th style="vertical-align:top;" headers="d14687e164-option" id="d14687e278">Tracking Event</th><td style="vertical-align:top;" headers="d14687e164-desc d14687e278">Read, Write</td></tr></tbody></table>
11. Save your changes.

From the API Integration section, copy the Client Id, the Client Secret, and the Authentication Base URI of the package. You must enter the package details when you connect the business unit with Global Promotions Management in the Global Promotions Management org.

#### See Also

- [_Salesforce Help_: Marketing Cloud Engagement Package Manager](https://help.salesforce.com/s/articleView?id=mktg.mc_overview_marketing_cloud_package_manager.htm&type=5&language=en_US)