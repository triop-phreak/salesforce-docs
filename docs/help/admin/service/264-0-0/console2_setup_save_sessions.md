---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 72cd979f21e946836a48d4a14c052439c1c7e6466531b45bb21c5dc19bd67895
title: Save User Sessions for a Salesforce Console in Salesforce Classic
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/console2_setup_save_sessions.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.console2_setup_save_sessions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6ef291bce5788ada2b766b0b504bd1c0738a656e0fee2f943fe35c11af36667e
description: Administrators can save user sessions so that when you close your browser or log out of Salesforce, you can quickly return to what you were working on when you log in again.
products:
  - Salesforce Platform
  - Service Cloud
  - Sales Cloud
release: "264"
---
# Save User Sessions for a Salesforce Console in Salesforce Classic

Administrators can save user sessions so that when you close your browser or log out of Salesforce, you can quickly return to what you were working on when you log in again.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d3926e41">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d3926e41 ">To save user sessions for a Salesforce console:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d3926e41 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

If a console is set up, user sessions are automatically saved so that when you log in again, the following appear: any previously open console tabs, custom console components, resized sidebar components, an open or closed search header, and interaction logs.

1. From Setup, enter Apps in the Quick Find box, then select **Apps**.
2. Select a console app.
3. Click **Edit**.
4. If user sessions aren’t saved, click Save User Sessions.
5. Click **Save**.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-console-264-0-0-production-enus/659d1a89-d54e-4e55-a699-2b99d5090a8e/images/icon_note.png)

Note Console uses the browser sessionStorage property to retain tabs until a user closes them. If a user logs out of Salesforce and logs in again using the same window, the previously open tabs reopen in the new session, even when Save User Sessions is disabled.

#### See Also

- [Console Configurable Features in Salesforce Classic](https://help.salesforce.com/s/articleView?id=service.console2_configuration.htm&release=264.0.0&type=5 "An administrator must enable and configure most console features to determine how console users view and work with data.")