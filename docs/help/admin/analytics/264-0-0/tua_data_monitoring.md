---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3b35df5a5c1ef57acacbdf757ed45f79ec911667ae3fce00a85d7afd73bf9b04
title: Monitor Your Data in Tableau Next
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/tua_data_monitoring.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.tua_data_monitoring.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8e6ebf851e89c3856a76fd735415102ad9050f54d0ecbb5e1f7d7726b6ca88f6
description: Monitor your data objects, data connections, and data transforms created or referenced in workspaces directly in Tableau Next without switching contexts. Use the Tableau Next Data Monitor to track data assets, including status, refresh history, source workspace, and other details. To quickly find assets, use the filter or search on any tab.
products:
  - Tableau Next
release: "264"
---
# Monitor Your Data in Tableau Next

Monitor your data objects, data connections, and data transforms created or referenced in workspaces directly in Tableau Next without switching contexts. Use the Tableau Next Data Monitor to track data assets, including status, refresh history, source workspace, and other details. To quickly find assets, use the filter or search on any tab.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=analytics.tua_editions.htm&amp;language=en_US" target="_blank">View supported editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d56591e56">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d56591e56 ">To view the Data Monitor</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d56591e56 ">Tableau Unmetered Consumer or Tableau Next Consumer Self-Service permission set and
              Data Cloud User permission set</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/images/icon_note.png)

Note All users with the correct permissions can view the Data Monitor. Users can only see data objects and connections for the asset types and individual assets they have permission to access. For more information, see [Data Governance and Sharing in Tableau Next](https://help.salesforce.com/s/articleView?id=analytics.tua_governance.htm&type=5&language=en_US).

Only data assets referenced in Tableau Next workspaces are visible in the Data Monitor.

1. From Tableau Next, click **Data Monitor**.
    
    ![View data monitor in Tableau Next](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/tua/images/tua_data_monitor.png)
2. The default view is Data Objects displaying your Data Lake Object (DLO) details.
    
    ![Data Objects tab](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/tua/images/tua_data_objects.png)
    
    1. To view the DLO details, refresh history, or to open the DLO, use the action menu ![Data monitor action menu](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/tua/images/tua_action_menu_icon.png).
    2. Filter objects by connector type, connection name, status, last run status, and so on. Filter the list by workspace or connector, or search by using specific text.
    3. To review the past refresh activity, open the refresh history. The refresh history shows each refresh attempt with its status, start time, and duration so you can track successful runs and failures.
        
        ![Refresh history for Data Objects](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/tua/images/tua_data_objects_refresh_history.png)
3. To view the list of your connections, click the **Data Connections** tab.
    
    ![Data Connections tab](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/tua/images/tua_data_connections.png)
    
    1. To view the connection details or open the connection, use the action menu ![Data monitor action menu](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/tua/images/tua_action_menu_icon.png).
    2. To view a list of all dependent assets, click the value in the Dependent Assets column.
    3. Filter connections by connector type, connection name, status, last run status, and so on. Filter by workspace or connector, or search by using specific text.
4. To view the list of your data transforms, click the **Data Transforms** tab.
    
    ![Data Transforms tab](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/tua/images/tua_data_transforms.png)
    
    1. Use the action menu ![Data monitor action menu](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/tua/images/tua_action_menu_icon.png) to view data transform details, refresh history, open the data transform, run it immediately, or schedule a run.
    2. Filter data transforms by status, last refresh time, and so on. Filter by workspace or status, or search by using specific text.
    3. To review past refresh activity, open the refresh history. The refresh history shows each transform run with its status, start time, and duration so you can track successful runs and failures.
        
        ![Refresh history for Data Transforms](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/tua/images/tua_data_transforms_refresh_history.png)