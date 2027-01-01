---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b9b01ab56ec002d3831859c813b77339c999e0230fff75ef8b159d793271fedb
title: Create a BPMN Model
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/pi_visualize_create_bpmn.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.pi_visualize_create_bpmn.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f47c2f162436ffdb11a4926a1f098ff2e8449983ffdac4137a5b1d9bb23dca30
description: Build a structured Business Process Model and Notation (BPMN) model from your event log.
products:
  - Data 360
release: "264"
---
# Create a BPMN Model

Build a structured Business Process Model and Notation (BPMN) model from your event log.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: All Editions of Salesforce supported by <span>Apromore</span>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d2314e55">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d2314e55 ">To create a BPMN model:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d2314e55 ">Create models</td>

          </tr>
        </tbody>
      </table>

A BPMN model represents the intended process design by using a standardized set of shapes, connectors, and gateways. You can discover a BPMN model automatically from your event log, or build and edit one manually in the BPMN Editor. After you create the model, use it for conformance checking and simulation. Conformance checking compares the discovered model against a reference model to identify deviations from the expected process flow.

1. To manually create a BPMN model from scratch.
    1. In the Apromore Portal, click **Add new** and select **BPMN model**.
    2. Enter a name for the model and click **OK**.
        
        The BPMN Editor opens with a blank canvas.
    3. Build your model by using the palette elements and save when complete.
2. Discover a BPMN model from your event log.
    1. Open your event log in Process discoverer.
    2. In the **View** section, move the **Process map to BPMN model** toggle button to **BPMN model**.
        
        Process discoverer discovers a BPMN model from the event log and shows it on the canvas.
    3. Click **Save BPMN** in the toolbar to save the discovered model to your workspace.
        
        The Save BPMN Model dialog opens. Enter a model name, an optional description, and a version number. To change the save location, click **Browse** and select a folder. Click **OK**.
3. Optionally, edit the discovered model in the BPMN Editor.
    1. In the Apromore Portal, double-click the saved BPMN model to open it in the BPMN Editor.
    2. Drag elements from the palette to the canvas to add tasks, gateways, and events.
    3. Connect elements by hovering over a shape until the connection arrows appear, then drag to the target element.
    4. Click **Save as version** to save the model as a new version.
4. Validate the model syntax.
    1. In the BPMN Editor toolbar, click the **Show/Hide syntax errors** icon.
        
        Syntax errors appear as red X icons and best-practice warnings appear as yellow exclamation icons on the affected elements. Hover over an icon to see the details.
5. Optionally, export the model to Salesforce Flow.
    
    In the BPMN Editor, click **Download** and select **Salesforce Flow metadata**. Apromore generates a flow draft from the model's structure, giving you a structural starting point instead of a blank flow.

After you have a BPMN model, use it for conformance checking or simulation. See [Check Conformance](https://help.salesforce.com/s/articleView?id=data.pi_monitor_check_conformance.htm&release=264.0.0&type=5 "Analyze the relationship between the intended process behavior in a BPMN model and the actual behavior recorded in an event log to detect process deviations, violations, and modeling inconsistencies.") and [Set Up a Simulation Scenario](https://help.salesforce.com/s/articleView?id=data.pi_analyze_set_up_simulation_scenario.htm&release=264.0.0&type=5 "Configure a simulation scenario on a Business Process Model and Notation (BPMN) model to predict how a process change affects case duration, waiting time, and cost. Define how cases arrive, how long activities take, which roles do the work, and how cases route.").

You can also animate an event log on the BPMN model to see how cases behave against the structured design. See [Discover the Process Model](https://help.salesforce.com/s/articleView?id=data.pi_visualize_discover_process_model.htm&release=264.0.0&type=5 "Generate a process map or Business Process Model and Notation (BPMN) model from your event log and explore it by using overlays, perspectives, abstraction settings, and filters.").