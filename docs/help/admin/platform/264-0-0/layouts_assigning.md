---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 23872611f1c5fb6e7c81b261696fae67ad05f8f7f38f0521bb53da18c684f796
title: Assign Page Layouts to Profiles or Record Types
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/layouts_assigning.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.layouts_assigning.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5aefdbd8a15de6522115161b8f47b1b13bb5632b5e0ebdd14534ba55ddc9d747
description: After defining page layouts, assign which page layouts users see. A user’s profile determines which page layout he or she sees. In addition, if your organization is using record types for a particular object, the combination of the user’s profile and the record type determine which page layout is displayed when a user views records for that object.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Assign Page Layouts to Profiles or Record Types

After defining page layouts, assign which page layouts users see. A user’s profile determines which page layout he or she sees. In addition, if your organization is using record types for a particular object, the combination of the user’s profile and the record type determine which page layout is displayed when a user views records for that object.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Page layouts are available in: <strong>All</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Record types are available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d190530e84">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d190530e84 ">To assign page layouts:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d190530e84 ">Manage Profiles and Permission Sets</td>

          </tr>
        </tbody>
      </table>

You can assign page layouts from:

- The object's customize page layout or record type page
- The original or enhanced profile user interface.

1. From the management settings for the appropriate object, go to Page Layouts or Record Types.
2. Click **Page Layout Assignment**.
3. Click **Edit Assignment**.
4. Use the table to specify the page layout for each profile.
    
    The table displays the page layout assignments for each profile. If your organization uses record types, a matrix displays a page layout selector for each profile and record type.
    
    When selecting page layout assignments:
    
    - Click a cell, column, or row heading to select all the table cells in that column or row.
    - Press SHIFT+click to select multiple adjacent table cells, columns, or rows.
    - Press CTRL+click to select multiple nonadjacent table cells, columns, or rows.
    - Click any cell and drag to select a range of cells.
    - Click **Next** or **Prev** to view another set of record types.
    
    Selected page layout assignments are highlighted. Page layout assignments you change are italicized until you save your changes.
5. If necessary, select another page layout to assign from the Page Layout To Use drop-down list and repeat the previous step for the new page layout.
6. Click **Save**.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_note.png)

Note To verify that users have the correct access to fields based on the page layout and field-level security, you can check the field accessibility grid. From Setup, enter Field Accessibility in the Quick Find box, then select **Field Accessibility**. From this page, choose a particular object to view and then select whether you want to check access by profiles, record types, or fields.

#### See Also

- [Page Layouts](https://help.salesforce.com/s/articleView?id=platform.customize_layout.htm&release=264.0.0&type=5 "Page layouts control the layout and organization of buttons, fields, s-controls, Visualforce, custom links, and related lists on object record pages. They also help determine which fields are visible, read only, and required. Use page layouts to customize the content of record pages for your users.")
- [Assign Record Types and Page Layouts in Profiles](https://help.salesforce.com/s/articleView?id=platform.users_profiles_record_types.htm&type=5&language=en_US)
- [Tailor Business Processes to Different Record Types Users](https://help.salesforce.com/s/articleView?id=platform.customize_recordtype.htm&release=264.0.0&type=5 "Record types let you offer different business processes, picklist values, and page layouts to different users. You can create record types to differentiate your regular sales deals from your professional services engagements, offering different picklist values for each. Or you can display different page layouts for your customer support cases versus your billing cases.")
- [Ways to Control User Access to Fields](https://help.salesforce.com/s/articleView?id=platform.customize_layoutoverview.htm&release=264.0.0&type=5 "Use field-level security to control user access to fields. Use page layouts to control the layout and organization of detail and edit pages in Salesforce, the Self-Service Portal, and the Salesforce Customer Portal.")