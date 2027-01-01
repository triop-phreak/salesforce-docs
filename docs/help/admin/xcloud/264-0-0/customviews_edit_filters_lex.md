---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b25d81c490e20b5081e89ecafdba9c766484b72493d2a41eef36f168eb54e81d
title: Edit List View Filters in Lightning Experience
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/customviews_edit_filters_lex.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.customviews_edit_filters_lex.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fcba3523983ff6c50e5c1bb715043e9e600a478b9c8746058a66efc1d313c8f5
description: To specify or broaden the scope of the records that you want to see in a list view, edit the list view filters.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Edit List View Filters in Lightning Experience

To specify or broaden the scope of the records that you want to see in a list view, edit the list view filters.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Group</strong>, <strong>Essentials</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d23290e80">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d23290e80 ">To edit list views:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d23290e80 ">Read on the type of record included in the list AND Create and Customize List
              Views</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d23290e80 ">To create, edit, or delete public list views:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d23290e80 ">Read on the type of record included in the list AND Create and Customize List Views
              AND Manage Public List Views</td>

          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-basics-264-0-0-production-enus/ae7c2ad1-25cf-4112-b7e1-5b69f3b1adc2/images/icon_important.png)

Important These steps work in Lightning Experience. If you see the App Launcher icon (![App Launcher icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-basics-264-0-0-production-enus/ae7c2ad1-25cf-4112-b7e1-5b69f3b1adc2/basics/images/app_launcher_icon.png)) on the left side of the navigation bar at the top of your screen, you're in Lightning Experience. If not, you’re in Salesforce Classic. List view filters also work differently in the Salesforce mobile app.

Some list views have predefined filter scopes and can’t be filtered. For example, the SOQL query for a generic Team list view or the Recently Viewed list view doesn’t allow further filtering of the query results.

1. From the list view, click ![Filters](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-basics-264-0-0-production-enus/ae7c2ad1-25cf-4112-b7e1-5b69f3b1adc2/basics/images/filterList_120.png).
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-basics-264-0-0-production-enus/ae7c2ad1-25cf-4112-b7e1-5b69f3b1adc2/images/icon_note.png)
    
    Note If the Filters panel says Locked Filters, then you don’t have permission to edit the list view. To edit the filters, clone the list view. Go to ![List View Controls](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-basics-264-0-0-production-enus/ae7c2ad1-25cf-4112-b7e1-5b69f3b1adc2/resources-global/_corporate/images/gear.png) and select **Clone**. Save the list view under a different name and make a selection for Who sees this list view? Then edit the filters for the cloned list view.
2. Edit, remove, or add filters to view only the records that meet your filter criteria. You have different options depending on the field you want to filter and the operator you choose.
3. From the Filter by dropdown menu, select an operator. For example, choose **equals**, **starts with**, or **excludes**.
4. For Value, make a selection or enter a value, then click **Done**.
    
    Filters support values only between the minimum and maximum for a signed 32-bit integer, or between -2,147,483,648 and 2,147,483,648. A value outside of this range disables that filter.
5. Adjust your filter logic if needed. The filter logic statement can’t reference a filter number that doesn’t exist.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-basics-264-0-0-production-enus/ae7c2ad1-25cf-4112-b7e1-5b69f3b1adc2/images/icon_note.png)
    
    Note NOT doesn’t work with parenthetical expressions. For example, the expression 1 AND NOT (2 AND 3) evaluates as 1 AND (NOT 2 AND 3). In the filter results, no records are returned when you’d expect to see some records.
6. To apply the edited filters and update the current list view, click **Save**.
    
    If you want to create a list view based on the filter changes you’ve made, click **Save As** instead.

Anyone with access to the list sees the results of your saved changes.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-basics-264-0-0-production-enus/ae7c2ad1-25cf-4112-b7e1-5b69f3b1adc2/images/icon_example.png)

Example

You want to display a set of opportunities on a board rather than in a grid, but the list view includes records with different record types. The Opportunities board can only display list views with records of a single record type. To make the view displayable on a board, edit the filters on your list view. On the Filters panel, select **Add Filter**. Choose **Opportunity Record Type** and the **equals** operator, then input the value of the record type you want. Your edited list view can now be displayed on the board.

#### See Also

- [Relative Date Filter Reference](https://help.salesforce.com/HTViewHelpDoc?id=filter_dates_relative.htm&language=en_US)