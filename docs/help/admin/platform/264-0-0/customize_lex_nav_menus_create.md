---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9ffcd78d389fb76d38fd95fc1835d2e2dd35cec60fb8e0d6ebc6df669dc5f703
title: Lightning App Navigation Bar Items
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/customize_lex_nav_menus_create.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.customize_lex_nav_menus_create.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5554ad6a7143721e8c2b304ca7a4b07dc8cdbb85e89113d86f297d851e423b43
description: Most of the items that appear in the App Launcher can appear in a Lightning app navigation bar. To add items to an app’s navigation bar, you can use the Lightning app creation wizard, which lets you choose from a list of available items.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Lightning App Navigation Bar Items

Most of the items that appear in the App Launcher can appear in a Lightning app navigation bar. To add items to an app’s navigation bar, you can use the Lightning app creation wizard, which lets you choose from a list of available items.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Professional</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d122053e73">User Permissions
            Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d122053e73 ">To view navigation menus:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d122053e73 ">View Setup and Configuration</td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d122053e73 ">To create navigation menus:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d122053e73 ">Customize Application</td>

        </tr>
      </tbody>
    </table>

The list of available items contains only those items in your org that are eligible for Lightning app navigation bars, which includes:

- Most standard objects, including Home, the main Chatter feed, Groups, and People
- Your org’s custom objects and apps
- Visualforce tabs
- Lightning component tabs
- Lightning page tabs
- Canvas apps via Visualforce tabs
- Web tabs

If the Lightning app was installed from a managed package, you can append navigation items below the original set of navigation items included in the Lightning app, which are locked.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_note.png)

Note

You can’t add Connected apps like Gmail™ and Microsoft® Office 365™ to the navigation bar. Users can continue to access them from the App Launcher.