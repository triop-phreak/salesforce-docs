---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4bc5bc27c540ebc3bb2213b0d2d72d1a97625d94674886294dbf3639f0eea453
title: Authenticate to Microsoft Teams to Conduct Remote Visits
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_remote_engagement_microsoft_teams_authenticate.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_remote_engagement_microsoft_teams_authenticate.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 66d822771eeb3959291768c5f037cf598850df658940e6316168b39a98cc0e5b
description: To plan and conduct remote engagement sessions, open a connection between Salesforce and Microsoft Teams. You authenticate only one time, and the connection with Microsoft Teams remains active until you revoke access.
products:
  - Life Sciences
release: "264"
---
# Authenticate to Microsoft Teams to Conduct Remote Visits

To plan and conduct remote engagement sessions, open a connection between Salesforce and Microsoft Teams. You authenticate only one time, and the connection with Microsoft Teams remains active until you revoke access.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d103219e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d103219e68 ">To use remote engagement features:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d103219e68 ">Use Life Sciences Remote Engagement permission</td>

          </tr>
        </tbody>
      </table>

Before you host or join remote sessions with Microsoft Teams from Life Sciences Customer Engagement, install the Microsoft Teams mobile app on your iPad. Then authenticate to your Microsoft Teams account so that Life Sciences Customer Engagement can:

- Create Microsoft Teams meetings on your behalf
- Start Microsoft Teams meetings directly from the Life Sciences Cloud mobile app

You can connect to Microsoft Teams from the Salesforce desktop site or from the Life Sciences Cloud mobile app.

## Authenticate to Microsoft Teams from Salesforce

To authenticate from Salesforce, follow these steps.

1. From your personal settings, in the Quick Find box, search for and select **External Credentials**.
2. In the tile of the Life Sciences Microsoft Teams OAuth external credential, click **Allow Access**.
3. Authenticate to Microsoft Teams. For example, enter a username and password.
    
    After authenticating to Microsoft Teams, you’re redirected back to Salesforce. The external credential is authenticated, and its tile shows Configured. To revoke authentication on an external credential, users click **Revoke Access**.

## Authenticate to Microsoft Teams from the Life Sciences Cloud Mobile App

To authenticate from the Life Sciences Cloud mobile app, follow these steps.

1. From your profile in the Life Sciences Cloud mobile app, open your profile.
2. Tap **Log in to Microsoft Teams**.
    
    The External Credentials page opens in Salesforce.
3. In the tile of the Life Sciences Microsoft Teams OAuth external credential, click **Allow Access**.
4. Authenticate to Microsoft Teams. For example, enter a username and password.
    
    After authenticating to Microsoft Teams, you’re redirected back to Salesforce. The external credential is authenticated, and its tile shows Configured. To revoke authentication on an external credential, users click **Revoke Access**.
5. To return to the Life Sciences Cloud mobile app, tap **Back** or **Done**.

#### See Also

- [Host Virtual Meetings with Your Customers](https://help.salesforce.com/s/articleView?id=ind.lsc_remote_engagement_use_remote_engagement.htm&release=264.0.0&type=5 "Run professional and efficient remote engagement sessions by managing participants and sharing your screen for interactive presentations. Schedule remote visits from the calendar with unique room IDs, passcodes, and meeting links. Send invitation emails to provide secure and easy access for all participants.")