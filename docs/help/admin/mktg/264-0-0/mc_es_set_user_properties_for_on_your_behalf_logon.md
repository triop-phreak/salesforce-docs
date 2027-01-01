---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 294493c57a7c2613bad2178c63e64b0928f7333482cd3e6aff0fb316a644b5d6
title: Set User Properties for On Your Behalf Logon
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_es_set_user_properties_for_on_your_behalf_logon.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_es_set_user_properties_for_on_your_behalf_logon.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9cdc9f7e8a85e7836ef08525b95d60934a35c6c8bfafafa043c1395740ccb5e0
description: Set user properties when you add or edit an On Your Behalf channel member account in Marketing Cloud Engagement.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Set User Properties for On Your Behalf Logon

Set user properties when you add or edit an On Your Behalf channel member account in Marketing Cloud Engagement.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_marketing_cloud_overview-264-0-0-production-enus/1e186ccb-0f5e-4734-95f2-d3581857a2d5/images/icon_note.png)

Note

Only one logon for each On Your Behalf account is permitted. Only one user for an On Your Behalf channel member is allowed.

1. On the Personal Information page, enter the user’s full name to display in the application.
2. Enter the reply email address.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_marketing_cloud_overview-264-0-0-production-enus/1e186ccb-0f5e-4734-95f2-d3581857a2d5/images/icon_note.png)
    
    Note The Reply Email Address field is only available if the Multi-From Connect advanced feature is enabled for your account.
3. Enter the notification email address. This email address receives notifications from application activities when the user requests an email.
4. Enter the username for the user to enter.
5. Select whether this user is authorized to access the application via the API.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_marketing_cloud_overview-264-0-0-production-enus/1e186ccb-0f5e-4734-95f2-d3581857a2d5/images/icon_note.png)
    
    Note The API User field is only available if the API advanced feature is enabled for your account.
6. Enter and re-enter a temporary password.
7. Select permissions for the user. If you select multiple permissions, the user will receive the lowest permission.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_marketing_cloud_overview-264-0-0-production-enus/1e186ccb-0f5e-4734-95f2-d3581857a2d5/images/icon_note.png)

Note To send the temporary password to the user’s notification email address, select Send Password Change Confirmation Email in Security Settings.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d40106e108">Permission</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d40106e111">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d40106e108 ">View Lists</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d40106e111 ">
              <p>View groups, including subscribers</p>
              <p>View lists, including subscribers</p>
              <p>View publications lists, including subscribers</p>
              <p style="margin-bottom:0;">View individual subscribers</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d40106e108 ">Upload to Lists</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d40106e111 ">
              <p>View, refresh, and export groups</p>
              <p>View, import, and export lists</p>
              <p>View, import, and export to publication lists</p>
              <p style="margin-bottom:0;">Create, view, and delete subscribers</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d40106e108 ">View Tracking</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d40106e111 ">
              <p>View enhanced tracking, move, compare email sends, view subscriber details, and export in
                tracking only</p>
              <p style="margin-bottom:0;">The user will only have access to tracking. </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d40106e108 ">Remove Access to Delete Lists</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d40106e111 ">Can’t delete lists, groups, or publication lists</td>

          </tr>
          <tr class="">
            <td data-label="Permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d40106e108 ">Remove Access to Modify Profile Attributes</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d40106e111 ">
              <p>Can’t add, modify, or delete attributes</p>
              <p style="margin-bottom:0;">The user still has access to view attribute details.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d40106e108 ">Remove Access to Lists</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d40106e111 ">
              <p>Can’t view all subscribers list</p>
              <p>Can’t preview emails for a subscriber</p>
              <p>Can’t create, view, update, or delete groups</p>
              <p>Can’t create, view, update or delete lists</p>
              <p style="margin-bottom:0;">Can’t create, view, update, or delete publication lists</p>
            </td>

          </tr>
        </tbody>
      </table>