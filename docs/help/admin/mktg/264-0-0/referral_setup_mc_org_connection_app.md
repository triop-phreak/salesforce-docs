---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b6a235eacab73d05469ebd3c6f40dd98e4b46d1a89f33505d4aef5485f98bc6b
title: Create a Package to Connect to Referral Marketing
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/referral_setup_mc_org_connection_app.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.referral_setup_mc_org_connection_app.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 62cdce3e2940c966cdfa02600195fa047295743d9233402d5350b1722ad2c9ce
description: Referral Marketing and Marketing Cloud Engagement are two different instances. To connect an Engagement business unit with Referral Marketing, create a package in the business unit that you want to connect. The package consists of the scope of the connection and the API integration details required to connect Referral Marketing with the business unit.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Create a Package to Connect to Referral Marketing

Referral Marketing and Marketing Cloud Engagement are two different instances. To connect an Engagement business unit with Referral Marketing, create a package in the business unit that you want to connect. The package consists of the scope of the connection and the API integration details required to connect Referral Marketing with the business unit.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Marketing Cloud Engagement</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d21255e54">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d21255e54 ">To create a package in Marketing Cloud Engagement:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d21255e54 ">Marketing Cloud Administrator role</td>

          </tr>
        </tbody>
      </table>

To connect Referral Marketing with multiple business units, create a package in each business unit that you want to connect. If the business units that you connect to roll up to a parent business unit, create a package in the parent business unit. When you connect a parent business unit with Referral Marketing, its child business units automatically connect with Referral Marketing.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-referral_marketing-264-0-0-production-enus/1fcdb600-30a8-4eeb-a7c1-9486e9b9f569/images/icon_note.png)

Note Marketing Cloud was rebranded to Marketing Cloud Engagement. Some features and labels in the apps continue to refer to the old name.

1. Log in to Marketing Cloud Engagement.
2. Ensure that you are in the business unit that you want to connect.
3. From Setup, in the Quick Find box, enter Installed Packages, and then select **Installed Packages**.
4. Click **New**.
5. Enter the name and description of your package.
6. Save your changes.
7. Click **Add Components**.
8. Select **API Integration** and click **Next**.
9. Select **Server-to-Server** and click **Next**.
10. In Scope, select these options:
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><tbody><tr class=""><th style="vertical-align:top;" headers="d21255e169-option" id="d21255e173">Email</th><td style="vertical-align:top;" headers="d21255e169-desc d21255e173">Read, Write, Send</td></tr><tr class=""><th style="vertical-align:top;" headers="d21255e169-option" id="d21255e182">Documents and Images</th><td style="vertical-align:top;" headers="d21255e169-desc d21255e182">Read, Write</td></tr><tr class=""><th style="vertical-align:top;" headers="d21255e169-option" id="d21255e191">Saved Content</th><td style="vertical-align:top;" headers="d21255e169-desc d21255e191">Read, Write</td></tr><tr class=""><th style="vertical-align:top;" headers="d21255e169-option" id="d21255e200">Automations</th><td style="vertical-align:top;" headers="d21255e169-desc d21255e200">Read, Write, Execute</td></tr><tr class=""><th style="vertical-align:top;" headers="d21255e169-option" id="d21255e209">Journeys</th><td style="vertical-align:top;" headers="d21255e169-desc d21255e209">Read, Write, Execute, Activate/Stop/Pause/Resume/Send/Schedule, Delete</td></tr><tr class=""><th style="vertical-align:top;" headers="d21255e169-option" id="d21255e219">Audiences</th><td style="vertical-align:top;" headers="d21255e169-desc d21255e219">Read, Write</td></tr><tr class=""><th style="vertical-align:top;" headers="d21255e169-option" id="d21255e228">List and Subscribers</th><td style="vertical-align:top;" headers="d21255e169-desc d21255e228">Read, Write</td></tr><tr class=""><th style="vertical-align:top;" headers="d21255e169-option" id="d21255e237">Market Audience</th><td style="vertical-align:top;" headers="d21255e169-desc d21255e237">Create, View, Update, Delete</td></tr><tr class=""><th style="vertical-align:top;" headers="d21255e169-option" id="d21255e246">Market Audience Member</th><td style="vertical-align:top;" headers="d21255e169-desc d21255e246">Create, View, Update, Delete</td></tr><tr class=""><th style="vertical-align:top;" headers="d21255e169-option" id="d21255e255">Marketing Cloud Connect</th><td style="vertical-align:top;" headers="d21255e169-desc d21255e255">Read, Write, Send</td></tr><tr class=""><th style="vertical-align:top;" headers="d21255e169-option" id="d21255e264">Data Extensions</th><td style="vertical-align:top;" headers="d21255e169-desc d21255e264">Read, Write</td></tr><tr class=""><th style="vertical-align:top;" headers="d21255e169-option" id="d21255e274">File Locations</th><td style="vertical-align:top;" headers="d21255e169-desc d21255e274">Read, Write</td></tr><tr class=""><th style="vertical-align:top;" headers="d21255e169-option" id="d21255e283">Tracking Event</th><td style="vertical-align:top;" headers="d21255e169-desc d21255e283">Read, Write</td></tr></tbody></table>
11. Save your changes.

From the API Integration section, copy the Client Id, the Client Secret, and the Authentication Base URI of the package. You must enter the package details when you connect the business unit with Referral Marketing in the Referral Marketing org.

#### See Also

- [_Salesforce Help_: Marketing Cloud Engagement Package Manager](https://help.salesforce.com/s/articleView?id=mktg.mc_overview_marketing_cloud_package_manager.htm&language=en_US)