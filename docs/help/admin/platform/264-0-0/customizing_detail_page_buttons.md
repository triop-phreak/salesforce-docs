---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e0abec488c297c0a8ee4f38fcf3ba991f08520ab392ca8132cdda509c8885aea
title: Customize Standard and Custom Buttons on Page Layouts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/customizing_detail_page_buttons.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.customizing_detail_page_buttons.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ffd8af311ab8f4eeaf6f8a9d539188955d839f56e3322e0faff7afc279ca557c
description: When customizing page layouts, you can control which standard and custom buttons are displayed and the order in which the custom buttons appear.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Customize Standard and Custom Buttons on Page Layouts

When customizing page layouts, you can control which standard and custom buttons are displayed and the order in which the custom buttons appear.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d218822e63">User
              Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d218822e63 ">To customize detail page buttons:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d218822e63 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. From the management settings for the object whose page layout you want to customize, go to **Page Layouts**.
2. Click **Edit** next to the page layout you want to customize.
3. Add, remove, or reorder the buttons on the layout.
    
    This process is different depending on which editor you’re using.
    
    - In the enhanced page layout editor, select the **Buttons** category on the palette and drag one or more buttons from the palette to the buttons section on the page layout. To remove a button, drag it from the layout back to the palette.
    - In the original page layout editor, double-click the **Detail Page Buttons** item in the Button Section.
4. Save the page layout.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_note.png)

Note Standard and custom buttons are also considered actions. In Lightning Experience, buttons are displayed along with quick actions in different places on a record page depending on the button type.

#### See Also

- [Customize Page Layouts with the Enhanced Page Layout Editor](https://help.salesforce.com/s/articleView?id=platform.layouts_customize_ple.htm&release=264.0.0&type=5 "Tailor your page layouts to the needs of your users with the enhanced page layout editor. Add, remove, or reorder actions, buttons, fields, and sections on a record’s detail page.")
- [Provide Actions, Buttons, and Links](https://help.salesforce.com/s/articleView?id=platform.working_with_buttons_links_actions.htm&release=264.0.0&type=5 "Buttons and links let users interact with Salesforce data and with external websites and services, such as search engines and online maps. Salesforce includes several standard buttons and links. You can also create custom ones. Actions let users do tasks, such as create records in the Chatter publisher and in the Salesforce app.")
- [Override Standard Buttons and Tab Home Pages](https://help.salesforce.com/s/articleView?id=platform.links_customize_override.htm&release=264.0.0&type=5 "You can override the behavior of standard buttons—like New, View, or Edit—in Salesforce Classic, Lightning Experience, and mobile independently. You can also override the tab home page that displays when a user clicks a standard, custom, or external object tab.")
- [Define Custom Buttons and Links](https://help.salesforce.com/s/articleView?id=platform.defining_custom_links.htm&release=264.0.0&type=5 "Define the action that occurs when a user clicks a custom button or link. Custom buttons and links can streamline actions within Salesforce or integrate Salesforce data with external URLs, applications, or systems.")