---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f53f3826095e11f70b3fc6a17d938bb3cd85e04fa7c10acde1675c07e52990dd
title: Create Compact Layouts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/compact_layout_create.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.compact_layout_create.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 86015293d348a7a02935eef19b405768351ff2b735d120743f9a823147e61d1c
description: Use compact layouts to customize the fields that display for object records when viewed in the Salesforce mobile app and Lightning Experience.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Create Compact Layouts

Use compact layouts to customize the fields that display for object records when viewed in the Salesforce mobile app and Lightning Experience.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All</strong> editions except <strong>Database.com</strong></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d62712e65">User
              Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d62712e65 ">To customize compact layouts:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d62712e65 ">Customize Application</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d62712e65 ">To view compact layouts:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d62712e65 ">View Setup and Configuration</td>

          </tr>
        </tbody>
      </table>

1. From the management settings for the object that you want to edit, go to Compact Layouts.
2. Create a new compact layout and give it a label.
3. Add up to 10 fields.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_tip.png)
    
    Tip Put the object’s Name field first to provide context for your users when they view a record.
4. Sort the fields by selecting them and clicking **Up** or **Down**.
    
    The order you assign to the fields determines the order in which they display.
5. Save the layout.
6. To set the compact layout as the primary compact layout for the object, click **Compact Layout Assignment**.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_example.png)

Example

Here’s a sample compact layout edit page for the Account object. It shows the name of the layout and a list of fields to display.

![Sample Compact Layout](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/extend_click/images/compact_layout_create.png)

Here’s the related page for the same account object in Lightning Experience, displaying six of the eight fields assigned to the compact layout. You can see the account’s name, phone number, business hours, website, owner, and type at the top of the page.

![Sample Layout](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/extend_click/images/compact_layout_example_lex.png)

And here’s what that same account record looks like in the mobile app.

![The newly created compact layout in the mobile app.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/extend_click/images/compact_layout_example_s1.png)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_note.png)

Note Up to ten fields on your compact layout populate the record highlights section at the top of each record view in the Salesforce mobile app. The record highlights section in Lightning Experience uses the first seven fields on the compact layout. However, the number of fields that display can vary based on the width of your screen, which record page is being viewed, and the permissions of the user.

#### See Also

- [Assign Compact Layouts to Record Types](https://help.salesforce.com/s/articleView?id=platform.compact_layout_assign.htm&release=264.0.0&type=5 "As with page layouts, there are separate compact layouts for each object. By default, each object derives its record highlight fields, preview cards, and action-related feed items from the predefined set of fields in the object’s read-only, system default compact layout. You can create custom compact layouts on an object-by-object basis. After you create one or more custom compact layouts, you set one as the primary compact layout for the object. The primary compact layout is then used as the new default for that object.")
- [Compact Layout Limitations and Considerations](https://help.salesforce.com/s/articleView?id=platform.compact_layout_notes.htm&release=264.0.0&type=5 "Keep these limitations and considerations in mind when using compact layouts.")
- [Compact Layouts](https://help.salesforce.com/s/articleView?id=platform.compact_layout_overview.htm&release=264.0.0&type=5 "A compact layout displays a record’s key fields at a glance in the Salesforce mobile app, Lightning Experience, and in the Outlook and Gmail integrations.")
- [Customize Case Hovers in Lightning Experience](https://help.salesforce.com/s/articleView?id=service.cases_set_up_lex_hovers.htm&type=5&language=en_US)