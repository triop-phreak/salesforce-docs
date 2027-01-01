---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5591eff55a0e54be991ed520c2b6ddfcb70fc6446df005ffe96e0b9955375cf2
title: Stream and Analyze Flow Execution Data in Apromore
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/pi_connect_salesforce_flow_analyze.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.pi_connect_salesforce_flow_analyze.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 830cf665e9084a4457ab87a34609ec6936b4c74afc75769aeac1355390a5aa50
description: Stream flow execution data to Apromore, discover the process model, and monitor performance in dashboards. Visualize how a flow runs, find bottlenecks, and analyze rework loops.
products:
  - Data 360
release: "264"
---
# Stream and Analyze Flow Execution Data in Apromore

Stream flow execution data to Apromore, discover the process model, and monitor performance in dashboards. Visualize how a flow runs, find bottlenecks, and analyze rework loops.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: All Editions of Salesforce supported by <span>Apromore</span>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d27927e58">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d27927e58 ">To stream and analyze flow execution data:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d27927e58 "><span>Apromore</span> Admin or <span>Apromore</span> Analyst permission set</td>

          </tr>
        </tbody>
      </table>

Before you begin:

- Enable persistent logging on the target flow version in Flow Builder. See [_Salesforce Help_: Log Flow Data Persistently to Data 360](https://help.salesforce.com/s/articleView?id=platform.automate_flow_data_cloud_logging.htm&type=5&language=en_US).
- Verify that you have the Apromore Admin or Apromore Analyst permission set.
- Enable data streaming for the flow.

## Discover the Process Model

Generate an interactive process map from your flow's event log to inspect execution paths and transition times, and export the model as BPMN.

1. From the **Sharing** dropdown list on the flow, select **Discover Process**.
    
    Apromore opens the flow's event log in Process discoverer.
2. Explore the interactive process map showing execution paths, average transition times, and AI-driven bottleneck analysis.

## Export as BPMN Model

To convert the process map into a BPMN model:

1. In **Process discoverer**, move the toggle switch to switch the process map to a BPMN view.
2. Click **Export** to save the BPMN model to your Apromore workspace.
3. Open the saved model in the BPMN editor to redesign or document the process.

## Create a Flow Orchestration from BPMN (Orchestrator Flows Only)

If your original flow is an orchestrator type, you can move the optimized BPMN model back to Flow Builder:

1. In the BPMN editor, click **Create flow orchestration**.
    
    Salesforce converts the BPMN stages, activities, and gateways into Flow Orchestration metadata and creates a draft orchestration. Flow Builder opens the draft orchestration in a new browser tab.
2. Review your configurations and save your changes.
3. Click **Activate**.

## View Flow Process in Apromore Dashboard

1. From the **Sharing** dropdown list on the flow, select **Open Dashboard**.
2. Review the dashboard, which shows:
    
    - Total execution volumes
    - Drop-off points
    - Element outcome distribution
    - Run duration statistics

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-process_intelligence-264-0-0-production-enus/03e69f77-cbc2-4df9-a1af-069bdf4124c6/images/icon_note.png)

Note When you customize a built-in dashboard, Apromore saves your changes for that flow only. Dashboards for other flows use the default configuration.

## Disable Data Streaming

Disabling streaming keeps all existing event logs in Apromore. Disabling streaming also deactivates the shortcuts to open Process discoverer and dashboards until you re-enable streaming.

To stop sending execution events:

1. From the **Sharing** dropdown list on the flow, select **Manage Data Streaming**.
2. Select **Disable Streaming**.

## Share Apromore Assets

Each flow has one pipeline, one event log, and one dashboard. When you enable data streaming for a flow, you become the owner of these assets in Apromore.

Other users who want to access a flow's Apromore assets (event log, dashboard, or process map) need the original owner to share the assets with them.

To share assets with other users:

1. In Apromore, locate the asset (pipeline, log, or dashboard).
2. Right-click the asset and select **Share**.
3. Add users or groups and assign the appropriate access level.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-process_intelligence-264-0-0-production-enus/03e69f77-cbc2-4df9-a1af-069bdf4124c6/images/icon_tip.png)

Tip Decide with your team who should own the data streaming configuration for shared flows, as only the owner can manage or share the connected Apromore assets.