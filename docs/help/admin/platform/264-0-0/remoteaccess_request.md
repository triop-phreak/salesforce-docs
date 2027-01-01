---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b3c403d50aa532adca24b4ac33e6a91c97e30a89cf4581cb906d34e261f5a7fa
title: Application Access Request
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/remoteaccess_request.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.remoteaccess_request.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 889eb069c22056d2b3c2dcba572c4d77216bf9cb4ebe9cc32ecce51d16484c3e
description: The external app you are using is requesting access to your Salesforce data. The external app has already been integrated into Salesforce by your admin.
products:
  - Salesforce Platform
release: "264"
---
# Application Access Request

The external app you are using is requesting access to your Salesforce data. The external app has already been integrated into Salesforce by your admin.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (<a href="https://help.salesforce.com/s/articleView?id=xcloud.overview_edition_lex_only.htm&amp;type=5&amp;language=en_US" target="_blank">not available in all orgs</a>) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d20904e67">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d20904e67 ">To manage, create, edit, and delete OAuth apps:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d20904e67 ">Manage Connected Apps</td>

          </tr>
        </tbody>
      </table>

To grant this app access to your Salesforce data, click **Allow**.

If the description of the app doesn’t match the app that you are using or you don’t want to grant access to your data for some other reason, click **Deny**.

If the logged-in user isn’t you, click **Not you?** to log out the current user and log in as yourself.

You can grant access to an external app only a specific number of times. Generally, you grant access for every device you use, such as a laptop and a desktop computer. The default is five per app. If you’ve reached the limit for your org, granting access to this app revokes access to the least recently used access token. The page displays the remote access app tokens about to be revoked.

After you’ve granted access to a remote access app, you can revoke it later by going to your personal information.

From your personal settings, enter Advanced User Details in the Quick Find box, then select **Advanced User Details**. No results? Enter Personal Information in the Quick Find box, then select **Personal Information**.

In the OAuth Connected Apps section, you can:

- View information about each connected app that you’ve granted access to, the number of times, and the last time the app attempted to access your information.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_code-264-0-0-production-enus/789bc523-706b-4ae4-8fe9-be6322e38b6b/images/icon_note.png)
    
    Note
    
    - A connected app can be listed more than once. Each time you grant access to an app, it obtains a new access token. Requests for refresh tokens increase the use count. Also, if an OAuth 2.0 connected app requests multiple tokens with different scopes, you see the same app multiple times.
    - Even if the connected app failed to access your information because it couldn’t log in, the Use Count and Last Used fields are updated.
    - Each connected app allows five unique approvals per user. After a fifth approval is made, the oldest approval is revoked. For OAuth 1.x, each issued access token counts as an approval and is listed as a separate entry in the table. For OAuth 2.0, the table lists each refresh token that counts as an approval. Other flows, such as user-agent flows, might also count as approvals. For consumers that use connected apps, avoid requesting OAuth 1.x access tokens or OAuth 2.0 refresh tokens more than once for each device. That way the limit of five unique approvals doesn’t impact your org.
- Click **Revoke** to revoke the app’s access. After you revoke the app, it can no longer access your Salesforce data.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_code-264-0-0-production-enus/789bc523-706b-4ae4-8fe9-be6322e38b6b/images/icon_important.png)
    
    Important Revoke all access tokens for a particular app to prevent it from accessing your Salesforce data.

- **[Application Access Request Approved](https://help.salesforce.com/s/articleView?id=platform.remoteaccess_request_approve.htm&release=264.0.0&type=5)**  
    The external app that you are using has requested access to your Salesforce data, and you approved this request. Close the browser window and go back to the app you were using.
- **[Application Access Request Denied](https://help.salesforce.com/s/articleView?id=platform.remoteaccess_request_deny.htm&release=264.0.0&type=5)**  
    The external application you are using has requested access to your Salesforce data and you denied this access. You should log out of Salesforce. You can go back to the originating application.