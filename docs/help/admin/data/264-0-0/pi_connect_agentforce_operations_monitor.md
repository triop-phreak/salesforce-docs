---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3a275098be4f98fe0714f725abc010a6f3522e99596a600b665fb95e6b670251
title: Monitor a Regrello Workflow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/pi_connect_agentforce_operations_monitor.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.pi_connect_agentforce_operations_monitor.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e433805fd2d197f82cf44399b6e96fc265a78058a58a8885b8077c2f60bbf0b7
description: Open a blueprint's default Apromore dashboard from Regrello to review workflow and task metrics.
products:
  - Data 360
release: "264"
---
# Monitor a Regrello Workflow

Open a blueprint's default Apromore dashboard from Regrello to review workflow and task metrics.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: All Editions of Salesforce supported by <span>Apromore</span>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d33082e55">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d33082e55 ">To open a blueprint's dashboard and process map:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d33082e55 ">Apromore access to the relevant event log from your admin and access to that
              blueprint in Regrello</td>

          </tr>
        </tbody>
      </table>

An analyst must create the blueprint's event log using the Regrello pipeline wizard. See [Create a Regrello Pipeline](https://help.salesforce.com/s/articleView?id=data.pi_connect_agentforce_operations_create.htm&release=264.0.0&type=5 "Create a pipeline in the Pipeline wizard to build an event log from a Regrello blueprint's workflow execution data.").

1. In Regrello, open the Blueprints page.
2. Find a blueprint that has active workflows running.
    
    Blueprints without workflow runs don't contain any data to monitor.
3. Click **More actions** (⋮) on the blueprint, and then select **Monitor with Apromore**.
    
    If you don't have Apromore access, contact your Apromore admin. The blueprint's default dashboard opens in Apromore.
4. On the Dashboards tab in Apromore, review the blueprint's workflow and task metrics, such as workflow duration, straight-through processing rate, and reopened tasks.
5. To explore process behavior, open Process discoverer from the process map.
    
    Process discoverer opens the event log created by the blueprint's default pipeline.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-process_intelligence-264-0-0-production-enus/03e69f77-cbc2-4df9-a1af-069bdf4124c6/images/icon_tip.png)

Tip If the dashboard doesn't load, verify that the blueprint has a default pipeline and an event log. Also, make sure that the blueprint ran at least once and that 2 to 2.5 hours have passed since the run. If it still doesn't load, contact your Apromore administrator.

To turn an improved process into a new blueprint, see [Build a Regrello Blueprint From a Process Model](https://help.salesforce.com/s/articleView?id=data.pi_connect_agentforce_operations_build_blueprint.htm&release=264.0.0&type=5 "Turn a Business Process Model and Notation (BPMN) process model in Apromore into a draft blueprint in Regrello so your automation starts from how your process actually runs, without manual rebuilding.").