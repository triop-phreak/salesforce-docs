---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 45eb3a5118736a3b0ef124be9bbcd70efe0c1cb8f3770e335eb4f96be3ba9f0c
title: Manage Dashboard Widgets
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/pi_monitor_manage_widgets.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.pi_monitor_manage_widgets.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 506402827ff9974cd7c5e59d34afff8969ebbd78dc2a982f45335d6083e2d483
description: Adjust the widgets on a dashboard that you've built—rearrange and resize them on the grid, and duplicate, move, or delete individual widgets.
products:
  - Data 360
release: "264"
---
# Manage Dashboard Widgets

Adjust the widgets on a dashboard that you've built—rearrange and resize them on the grid, and duplicate, move, or delete individual widgets.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: All Editions of Salesforce supported by <span>Apromore</span>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d18711e55">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d18711e55 ">To manage dashboard widgets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d18711e55 ">Edit dashboards</td>

          </tr>
        </tbody>
      </table>

Create a dashboard and add widgets to it. See [Create a Dashboard](https://help.salesforce.com/s/articleView?id=data.pi_monitor_create_dashboard.htm&release=264.0.0&type=5 "A dashboard brings the KPIs and metrics that matter most into a single view, so you can track the health of a process and act on issues as they emerge. Build a dashboard across one or more event logs from scratch, from your KPIs and metrics, or from a template, and tailor it to what you need to monitor.") and [Adding Dashboard Widgets](https://help.salesforce.com/s/articleView?id=data.pi_monitor_add_widgets.htm&release=264.0.0&type=5 "Widgets show the KPIs, metrics, and process statistics that you want to monitor on a dashboard. Each widget has a widget type that fits what you want to show and a data source that supplies its data.").

After you add widgets to a dashboard, arrange them to build the view you want. Reposition and resize widgets on the grid, and duplicate, move, or delete individual widgets.

## Rearrange and Resize Widgets

Widgets sit on a grid of cells. Each widget type starts at a default size, and you can resize it up to its maximum but not below its default size.

1. Drag a widget to reposition it on the grid.
2. To resize a widget, drag its bottom corner.
    
    Widget grid sizes (in grid cells)   
    | Widget type | Default size | Maximum size |
    | --- | --- | --- |
    | Tile | 2 by 2 | 12 by 24 |
    | Chart | 6 by 4 | 12 by 24 |
    | Table | 4 by 4 | 12 by 24 |
    | Shortcut or link | 1 by 1 | 2 by 1 |
    | Text | 8 by 4 | 12 by 24 |

## Duplicate, Move, or Delete a Widget

1. Click the widget's **Options** icon (the three dots), or right-click the widget.
2. Select an action.
    
    - **Duplicate**—copy the widget, including its data, filters, and design settings, to the current view or another view. The copy is identical to the original, so you can then make any further adjustments to it.
    - **Move**—move the widget to another view. This action is available only if the dashboard has multiple views.
    - **Delete**—remove the widget from the dashboard.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-process_intelligence-264-0-0-production-enus/03e69f77-cbc2-4df9-a1af-069bdf4124c6/images/icon_example.png)

Example

Duplicating a widget is useful when you want a similar widget with only minor changes. For example, while analyzing a Purchase-to-Pay process log, suppose you have a widget that shows the average duration for the invoice management stage, with filters and appearance already configured. To show the same metric for the delivery stage, duplicate the widget and change the filter instead of building a new widget from scratch.

To reuse one widget's formatting and filters on another widget, copy its design and filters from the options menu, and then paste them onto the target widget.