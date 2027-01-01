---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7f6e0618248e4e363fc95dad16f72625243063910504ef68a0636ff17e70c394
title: Format Multiple Dashboard Widgets at Once
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/tua_create_dashboard_bulk_styling.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.tua_create_dashboard_bulk_styling.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 24d2d6bd5b6cd757c6720daedc22f85ad60df038f9329351b87bed02434893ed
description: Apply the same formatting to several dashboard widgets in one action. Select widgets together and edit their shared styles, or copy formatting from one widget and paste it onto others.
products:
  - Tableau Next
release: "264"
---
# Format Multiple Dashboard Widgets at Once

Apply the same formatting to several dashboard widgets in one action. Select widgets together and edit their shared styles, or copy formatting from one widget and paste it onto others.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=analytics.tua_editions.htm&amp;language=en_US" target="_blank">View supported editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d46987e54">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d46987e54 ">To edit Tableau Next dashboards:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d46987e54 "><span>Tableau Unmetered Platform Analyst or Tableau Next Platform Analyst</span> permission set</td>

          </tr>
        </tbody>
      </table>

## Style Selected Widgets Together

1. In the dashboard editor, **Command+Option+C** (macOS) or **Control+Alt+C** (Windows) the widgets that you want to format, or drag a selection box around them.
2. In the styling panel, apply the shared styles that you want to change.
    
    For example, select multiple filter widgets to change their text color and font size, or select multiple visualizations to apply common chart formatting.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/images/icon_note.png)

Note When you select widgets of the same type, the styling panel shows their shared type-specific options, such as text color and font size for filter widgets. When you select different widget types, the panel shows only the widget-level styles common to all selected widgets.

## Copy and Paste Widget Formatting

1. Select the source widget that has the formatting that you want to copy.
2. Press **Command+Option+C** (macOS) or **Control+Alt+C** (Windows).
3. Select the target widget or widgets where you want to apply the style.
4. Press **Command+Option+V** (macOS) or **Control+Alt+V** (Windows) to paste the formatting.