---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1b27abbe827544e46d33849d3265cd03803fbf939d63d2d8f5dfd8a26c8d4387
title: Manage Archive Widget Controls and Layout
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/archive_o_manage_archive_widget_controls_layout.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.archive_o_manage_archive_widget_controls_layout.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 34c7dd8df94925c29fe58dab0ee585bff29ce60b66fe6926fae578a2fdc446a5
description: Enables Archive managed package administrators to centrally manage the display and configuration of objects within widgets, enhancing user visibility and interaction. This functionality allows for defining both root and child objects that end users can query. Additionally, the layout provides insights into parent-child object relationships via the "Is Root" identifier.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Manage Archive Widget Controls and Layout

Enables Archive managed package administrators to centrally manage the display and configuration of objects within widgets, enhancing user visibility and interaction. This functionality allows for defining both root and child objects that end users can query. Additionally, the layout provides insights into parent-child object relationships via the "Is Root" identifier.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-own_from_salesforce-264-0-0-production-enus/a5ca5c62-de06-47e8-a564-61384690e6c8/images/icon_note.png)

Note This content relates to Archive. For Salesforce Archive, see [Store Data Externally with Salesforce Archive](https://help.salesforce.com/s/articleView?id=xcloud.archive_overview.htm&type=5&language=en_US).

Key Features

- Centralized Management: Administrators can configure all objects visible in the widget from a single location.
- Predefined Layouts: Choose from two predefined layout options.
    
    - To display multiple child objects within the widget, use `customListRelatedRecordsArchivedWidget`.
    - If displaying a single child object is preferred, opt for `customSingleRelatedRecordsArchivedWidget`.
- Related Tabs: Once expanded, and if defined, the widget displays a related tab showing the "Is Root" indicator, identifying whether an object is a parent or a child object.
- Preview Table (Deprecated): Starting with Archive Package 21, the Preview Table feature from the Archive Policy form no longer controls the root layout setting. This feature is deprecated.
- Non-Customizable Widgets: Please note that the `RelatedRecordArchivedWidget` isn't customizable.

To customize your Archive Widget layout:

1. From the Archive Package, go to Settings.
2. Select **Widget Search Layout**.
3. Search or enter the required sObject and add up to 15 available fields to the Selected Fields column.
4. An asterisk(\*) identifies fields that have not been indexed. Fields that have been indexed are retrieved much faster than non-indexed fields. We recommend removing non-indexed fields. If you still want to view non-indexed fields via the Archive Widget, please contact Support.
5. The "Show Is Root" column lets you show the end user whether the record is part of the root or a child record. By default, the setting is toggled off.

When double-clicking a record in search, the expanded view is opened.

The expanded view includes these sections.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;">Detail</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;">Shows all archived data fields on the record</p>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;">Related</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;">Shows all related records, both archived in the same operation
                and those that aren't. The maximum display is 200 child records.</p>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;">Related Legal Hold Requests</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;">Shows specific records linked to legal hold directives.</p>
            </td>

          </tr>
        </tbody>
      </table>

Click the Related tab.

When enabled, the first column, Is Root?, indicates that the record is a root record. Is Root? helps you identify what further actions are applicable (for example unarchive).

To prevent users from downloading files via the Archive Widget, see [Salesforce Authenticated User Permission Requirements for Archive](https://help.salesforce.com/s/articleView?id=platform.archive_o_auth_user_permission_requirements.htm&release=264.0.0&type=5 "Required setup and configuration for an Authenticated User in the Archive managed package.").