---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 406c4f6e8ae4547595b6cf4b5cc805b5c7c0ee5b4157edf19b18a211f6d2ef44
title: Application Access Request Approved
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/remoteaccess_request_approve.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.remoteaccess_request_approve.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e594842b8ce80a5c7dbf01dbdb4cec2a9cdd867da202a1dbac48dcb8d3a27973
description: The external app that you are using has requested access to your Salesforce data, and you approved this request. Close the browser window and go back to the app you were using.
products:
  - Salesforce Platform
release: "264"
---
# Application Access Request Approved

The external app that you are using has requested access to your Salesforce data, and you approved this request. Close the browser window and go back to the app you were using.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (<a href="https://help.salesforce.com/s/articleView?id=xcloud.overview_edition_lex_only.htm&amp;type=5&amp;language=en_US" target="_blank">not available in all orgs</a>) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d38175e67">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d38175e67 ">To manage, create, edit, and delete OAuth apps:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d38175e67 ">Manage Connected Apps</td>

          </tr>
        </tbody>
      </table>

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