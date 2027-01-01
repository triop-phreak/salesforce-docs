---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2de19d134ae08f67d71f5bdb08b27be1f32213b634ec03c3b7d129ff3c1d4e6f
title: Animate Multiple Logs on a BPMN Model
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/pi_visualize_animate_multiple_logs.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.pi_visualize_animate_multiple_logs.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bbcbaef7156bed3c3f3780c42f623640a72fda9dfe4e5dceda168dfeee86636c
description: Replay two or more event logs together on a single BPMN model to compare how different variants of the same process behave against the intended design.
products:
  - Data 360
release: "264"
---
# Animate Multiple Logs on a BPMN Model

Replay two or more event logs together on a single BPMN model to compare how different variants of the same process behave against the intended design.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: All Editions of Salesforce supported by <span>Apromore</span>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d13187e55">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d13187e55 ">To animate multiple logs:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d13187e55 ">Animate logs</td>

          </tr>
        </tbody>
      </table>

Your Apromore workspace requires a BPMN model of the process and the event logs that you want to animate against it. The BPMN model represents how the process is meant to run, and each log animates on top of it. See [Create a BPMN Model](https://help.salesforce.com/s/articleView?id=data.pi_visualize_create_bpmn.htm&release=264.0.0&type=5 "Build a structured Business Process Model and Notation (BPMN) model from your event log.").

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-process_intelligence-264-0-0-production-enus/03e69f77-cbc2-4df9-a1af-069bdf4124c6/images/icon_note.png)

Note The log animator can't handle a model where two tasks share the same label. Give every task in the model a unique label before you animate.

Animating multiple logs together shows how variants of the same process diverge. Each token is one case, and its color identifies the log that the case comes from. Because every log animates on the same BPMN model, you can watch where the variants follow the model and where they deviate.

1. In the Apromore Portal, select the BPMN model and the event logs that you want to animate.
    
    To animate, select both the BPMN model and its associated event logs. If the logs and model have no common activity names, Apromore displays an error.
2. Right-click and select **Animate log**, or click the **Animate log** icon in the menu bar.
    
    The Log Animator opens with the logs loaded on the BPMN model.
3. Click **Play** to start the animation.
    
    Tokens move through the model. Each token's color identifies its source log.
4. Optionally, to change the color of a log or hide it.
    1. To color a log, click the pie chart next to the log name, and then select a default color or enter a custom color code.
    2. To hide a log, clear the checkbox below its pie chart.
    3. To see a log's statistics, hover over its pie chart.
5. Use the playback controls to pace your analysis.
    
    Adjust the speed with the vertical speed bar. Use the timeline controls to fast-forward, rewind, or skip to the start or end of the replay.

To animate a single log, animate it in Process discoverer on either the process map or the BPMN model. See [Discover the Process Model](https://help.salesforce.com/s/articleView?id=data.pi_visualize_discover_process_model.htm&release=264.0.0&type=5 "Generate a process map or Business Process Model and Notation (BPMN) model from your event log and explore it by using overlays, perspectives, abstraction settings, and filters.").