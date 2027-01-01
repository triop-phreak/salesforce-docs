---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a5f73af409c2fb1a388baf2181249889456bb9f06d698ee99f2b409f8d17688d
title: Manage External Client App OAuth Usage
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/manage_external_client_app_usage.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.manage_external_client_app_usage.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ee5227bd427979b764b2a41af432bcd0f76eea1bbc067f15309123fcd5bb9347
description: The External Client Apps OAuth Usage page displays information about external client apps for the current org, all users for a specific external client app, and all tokens for a specific user. These apps have an active access or refresh token. From this page, you can revoke a specific token, all tokens for a user of a specific external client app, or all tokens of a specific external client app.
products:
  - Security
  - Cross Cloud
release: "264"
---
# Manage External Client App OAuth Usage

The External Client Apps OAuth Usage page displays information about external client apps for the current org, all users for a specific external client app, and all tokens for a specific user. These apps have an active access or refresh token. From this page, you can revoke a specific token, all tokens for a user of a specific external client app, or all tokens of a specific external client app.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d75126e49">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d75126e49 ">To revoke tokens</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d75126e49 ">View all External Client Apps, view their settings, and edit their policies</td>
          </tr>
        </tbody>
      </table>

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-identity-264-0-0-production-enus/e482eaae-1241-4ec4-8fc8-e2d93fe39892/images/icon_tip.png)

Tip Setup with Agentforce can help you manage external client app OAuth usage. For more information, see [Setup with Agentforce](https://help.salesforce.com/s/articleView?id=xcloud.setup_agentforce_overview.htm&language=en_US) and [Identity Management in Setup with Agentforce](https://help.salesforce.com/s/articleView?id=xcloud.setup_agentforce_identity.htm&language=en_US).

1. From Setup, in the Quick Find box, enter External Client Apps, and then select **OAuth Usage**.
    
    The resulting list can be long because it contains all external client apps that are available to your users.
2. To open the detail page for an external client app, click the name of the app.
    
    From the detail page, to manage the app’s access policies, go to the Policies tab and click **Edit**. To configure settings, click the Settings tab.
3. To see information about users, click the user count number to open the External Client Apps Usage by User page.
    
    User information includes:
    
    - When they first used the app
    - The time of their most recent use of the app
    - The total number of times they’ve used the app
    
    From this page, to end a user’s access to the current session, then click **Revoke**. To end sessions for more than one user at a time, select the users and then click **Bulk Revoke**.