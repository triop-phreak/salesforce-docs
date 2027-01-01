---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 568a12c63a4b2ba4c7ffb2b6ba2cc6d8e45cda0f09b3c97312d15d5d4d08636f
title: Set a Default Log
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/pi_monitor_manage_dashboard_default_log.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.pi_monitor_manage_dashboard_default_log.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cd67beaa2e8985cda477eb6bcfaa1584b67679919542bdaffd9a84980837f66f
description: Set a default log for a dashboard so that every new log-based widget you add draws from it automatically.
products:
  - Data 360
release: "264"
---
# Set a Default Log

Set a default log for a dashboard so that every new log-based widget you add draws from it automatically.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: All Editions of Salesforce supported by <span>Apromore</span>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d9475e55">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d9475e55 ">To set a default log:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d9475e55 ">Edit dashboards</td>

          </tr>
        </tbody>
      </table>

Add data sources to the dashboard. See [Adding Dashboard Widgets](https://help.salesforce.com/s/articleView?id=data.pi_monitor_add_widgets.htm&release=264.0.0&type=5 "Widgets show the KPIs, metrics, and process statistics that you want to monitor on a dashboard. Each widget has a widget type that fits what you want to show and a data source that supplies its data.").

After you add data sources to a dashboard, set a default log so that every new log-based widget you add draws from it automatically, instead of prompting you to choose a log each time.

1. In edit mode, click the **Info** icon to open the settings panel and view the list of all logs used as data sources in the dashboard's widgets.
2. Click the **Flag** icon next to the log to set as the default.
    
    For example, set the Claims Management log as the default so that every new log-based widget you create is based on the Claims Management log.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-process_intelligence-264-0-0-production-enus/03e69f77-cbc2-4df9-a1af-069bdf4124c6/images/icon_note.png)
    
    Note To remove the default, click the **Flag** icon again.

#### See Also

- [Manage a Dashboard](https://help.salesforce.com/s/articleView?id=data.pi_monitor_manage_dashboard.htm&release=264.0.0&type=5 "After you build a dashboard, manage its data sources, share it with your team, and duplicate or delete a dashboard you no longer need.")