---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5e245ffae904b9577fde08c121661c9b7b8c682bae71dab7bb844f24855e99fe
title: Edit Window Open Properties
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/editing_window_open_properties.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.editing_window_open_properties.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3d42d913a735120d6a64db30eae3802e3e71447730db9dbe249d034cdcf96c78
description: Custom buttons and links can open in different types of windows. If you configure a custom button or link to open in a window, set the window properties. If you leave the window properties blank, the custom button or link uses the default settings of the user’s browser.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Edit Window Open Properties

Custom buttons and links can open in different types of windows. If you configure a custom button or link to open in a window, set the window properties. If you leave the window properties blank, the custom button or link uses the default settings of the user’s browser.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: <strong>All</strong> Editions except <strong>Database.com</strong></p>
              <p style="margin-bottom:0;">S-controls are
                available in: <strong>Contact Manager</strong>, <strong>Group</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>,
                <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions
              </p>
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d216626e89">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d216626e89 ">To edit custom button or link properties:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d216626e89 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

To edit the window open properties.

1. From the management settings for the object whose button or link you want to edit, go to Buttons, Links, and Actions, and then click the button or link name. Custom buttons aren’t available on the user object.
2. Click **Window Open Properties**.
3. Edit the window properties.
    
    | Window Property | Description |
    | --- | --- |
    | Width | The window width (in pixels). |
    | Height | The window height (in pixels). |
    | Window Position | The location on the screen where you want the window to open. |
    | Resizeable | Allow users to resize the window. |
    | Show Address Bar | Show the browser’s address bar that contains the URL. |
    | Show Scrollbars | Show browser scrollbars in the window. |
    | Show Toolbars | Show the browser toolbars. Toolbars normally contain navigation buttons like Back, Forward, and Print. |
    | Show Menu Bar | Show the browser menus. The menus typically contain option like File and Edit. |
    | Show Status Bar | Show the status bar at the bottom of the browser. |
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_note.png)
    
    Note Some properties aren’t available depending on the behavior of the custom button or link. For example, if you chose Execute JavaScript, no window open properties are available.
4. Save your changes.

#### See Also

- [Define Custom Buttons and Links](https://help.salesforce.com/s/articleView?id=platform.defining_custom_links.htm&release=264.0.0&type=5 "Define the action that occurs when a user clicks a custom button or link. Custom buttons and links can streamline actions within Salesforce or integrate Salesforce data with external URLs, applications, or systems.")