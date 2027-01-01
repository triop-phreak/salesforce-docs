---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 933b18accde994d27f18497d1c14149bd3426545a241b487fffdfcf70e3f647a
title: Create and Reuse Dashboard Templates
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/pi_monitor_create_dashboard_template.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.pi_monitor_create_dashboard_template.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3f976ce44babf32a19ed0e441493ca772cdb6cc5ff6248999a768356b6417adb
description: Use a predefined template to get a one-click report on any dataset, or download a custom dashboard as a template to reuse it with other logs that have the same schema.
products:
  - Data 360
release: "264"
---
# Create and Reuse Dashboard Templates

Use a predefined template to get a one-click report on any dataset, or download a custom dashboard as a template to reuse it with other logs that have the same schema.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: All Editions of Salesforce supported by <span>Apromore</span>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d16773e55">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d16773e55 ">To create and reuse a dashboard template:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d16773e55 ">Edit dashboards</td>

          </tr>
        </tbody>
      </table>

Dashboard templates let you reuse a dashboard configuration without rebuilding it. Two types are available.

**Predefined templates** provide a one-click report on any dataset. Select the Performance template, choose up to five event logs, and Apromore builds a preconfigured dashboard instantly. Use a predefined template any time you want a ready-made view on a new dataset—no saving or downloading required.

**Custom templates** let you reuse a dashboard you built or customized. Download it as a JSON template, and then upload it and map it to other logs that share the same schema. You can also send the file to another user, who uploads it and maps it to their logs.

## Create a Dashboard from a Predefined Template

Predefined templates build a dashboard of preconfigured widgets so you get insights without designing a layout from scratch. Choose the **Performance** template for process-performance widgets, or the **KPIs & Metrics** template to build a dashboard from your existing KPIs and metrics.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-process_intelligence-264-0-0-production-enus/03e69f77-cbc2-4df9-a1af-069bdf4124c6/images/icon_note.png)

Note If you analyze a Flow process, open a preconfigured dashboard directly from Flow. From the flow's list view or flow tab, use the one-click analysis action to open a prebuilt dashboard, based on the **Performance** template, in view mode with the Flow event log preloaded. This action is available when execution data ingestion is enabled for the flow and you have the permission to view or edit dashboards.

1. Open **Dashboards** and click **Add new**.
2. Select a template—**Performance** or **KPIs & Metrics**.
3. Select the data for the template.
    
    - For the **Performance** template, select up to five event logs.
    - For the **KPIs & Metrics** template, select the KPIs and metrics to include.
4. Enter a name and an optional description, then click **Create**.
    
    Apromore builds the dashboard with the template's preconfigured widgets.

## Download a Template

Download a dashboard as a JSON template to reuse it with other logs, or send it to another user. The JSON file captures the complete dashboard schema, including widget types, configuration, layout, filtering, and styling.

1. Open the dashboard you want to download as a template.
2. In the toolbar, click **Download** and select **Template (JSON)**.
    
    Apromore downloads the dashboard as a JSON file that another user can upload and apply to their own logs.

## Upload and Map a Template

Upload a template and map it to logs, KPIs, and metrics in your workspace so its widgets display your data.

1. Open **Dashboards**, click **Add dashboard**, point to **From template**, and select **Upload template**.
2. Upload the template file.
    
    Upload a JSON file. Apromore shows an error if the file isn't a valid JSON template.
3. Enter a name and a description for the dashboard.
4. Map the template's reference logs, KPIs, and metrics to items in your workspace.
    
    Apromore parses the template, identifies the items it references, and for each one provides a dropdown list to search for and select a workspace log. As you select a log, Apromore runs a schema compatibility check on the attributes, format, and type, and lists any missing attributes in a tooltip. If the reference log has a cost applied, Apromore also checks the cost.
    
    Shortcut mapping is optional. If you leave a shortcut unmapped, Apromore doesn't show its widget.
5. Click **Create**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-process_intelligence-264-0-0-production-enus/03e69f77-cbc2-4df9-a1af-069bdf4124c6/images/icon_note.png)
    
    Note You can create the dashboard even if a log is incompatible. Widgets that use missing attributes appear blank.