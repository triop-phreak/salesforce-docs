---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e133ab82e53a4e3d4a44497d137cebc791fdd80dadbe26243adf78db01f51b30
title: Create a List View Chart in Lightning Experience
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/customviews_listview_chart_create_lex.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.customviews_listview_chart_create_lex.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a3129cc437bd36ad73c9e18c5eb301973203c3a7a97621d4530ed2ed8415d35b
description: "Create a chart to visualize list view data. There are three types of charts: vertical bar, horizontal bar, and donut. For any list view chart, you can change the data display to another type, if desired. When you create a list view chart for an object, such as Opportunities or Leads, the chart is associated with the object. The chart is available for any list view that you have permission to see for that object, except the Recently Viewed list."
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Create a List View Chart in Lightning Experience

Create a chart to visualize list view data. There are three types of charts: vertical bar, horizontal bar, and donut. For any list view chart, you can change the data display to another type, if desired. When you create a list view chart for an object, such as Opportunities or Leads, the chart is associated with the object. The chart is available for any list view that you have permission to see for that object, except the Recently Viewed list.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Essentials</strong>, <strong>Group</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d37678e83">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d37678e83 ">To create list view charts:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d37678e83 ">Read on the type of record included in the list AND Create and Customize List
              Views</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d37678e83 ">To see list view charts:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d37678e83 ">Read on the type of record included in the list</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-basics-264-0-0-production-enus/ae7c2ad1-25cf-4112-b7e1-5b69f3b1adc2/images/icon_note.png)

Note These steps work in Lightning Experience. If you see the App Launcher icon (![App Launcher icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-basics-264-0-0-production-enus/ae7c2ad1-25cf-4112-b7e1-5b69f3b1adc2/basics/images/app_launcher_icon.png)) on the left side of the navigation bar at the top of your screen, you're in Lightning Experience. If not, you're in Salesforce Classic.

1. On an object home page, select a list view with data you want to visualize.
2. Click ![list view charts icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-basics-264-0-0-production-enus/ae7c2ad1-25cf-4112-b7e1-5b69f3b1adc2/basics/images/chart_120.png).
3. In the Charts panel that appears, click ![List view controls](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-basics-264-0-0-production-enus/ae7c2ad1-25cf-4112-b7e1-5b69f3b1adc2/resources-global/_corporate/images/gear.png).
4. Select **New Chart**.
    
    A dialog box appears.
5. Enter a chart name.
6. Select a chart type: vertical bar, horizontal bar, or donut.
7. Select the aggregate type, aggregate field, and grouping field.
    
    The aggregate type specifies how the field data is calculated: by sum, count, or average. The aggregate field specifies the type of data to calculate. The grouping field labels the chart segments.
8. To view your chart, click **Save**.
    
    Chart data isn’t automatically refreshed when you change list views. To see the latest chart data, manually refresh the list view with ![list view refresh icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-basics-264-0-0-production-enus/ae7c2ad1-25cf-4112-b7e1-5b69f3b1adc2/basics/images/refresh_120.png).

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-basics-264-0-0-production-enus/ae7c2ad1-25cf-4112-b7e1-5b69f3b1adc2/images/icon_example.png)

Example

Your sales team wants to compare accounts by number of employees to focus prospecting efforts on large corporations. One of the reps creates a horizontal bar chart by selecting **Sum** as the aggregate type, **Employees** as the aggregate field, and **Account Name** as the grouping field. The chart shows the number of employees at each account by account name.

A chart shows up to seven unique grouping fields. If your chart has more than seven grouping fields, the chart shows each of the top six grouping fields by name and combines all other grouping fields into one category called Other.