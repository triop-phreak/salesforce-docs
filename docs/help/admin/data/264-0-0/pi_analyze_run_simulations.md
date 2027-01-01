---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4aef463e0c08278d1004e2d448393bf40648087bf9785450e310736b62eca3a2
title: Run a Simulation and Compare Results
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/pi_analyze_run_simulations.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.pi_analyze_run_simulations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3e460f6a2687d9802f365f7c417e4f4f480929a2e297f7018973cdcda545a4fc
description: Run a simulation against a Business Process Model and Notation (BPMN) model to produce a simulated event log. Compare that log against your original log in a dashboard to predict how a process change affects case duration, waiting time, and cost.
products:
  - Data 360
release: "264"
---
# Run a Simulation and Compare Results

Run a simulation against a Business Process Model and Notation (BPMN) model to produce a simulated event log. Compare that log against your original log in a dashboard to predict how a process change affects case duration, waiting time, and cost.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: All Editions of Salesforce supported by <span>Apromore</span>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d14158e55">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d14158e55 ">To run simulations:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d14158e55 ">Simulate models</td>

          </tr>
        </tbody>
      </table>

You set up a simulation scenario on your BPMN model. See [Set Up a Simulation Scenario](https://help.salesforce.com/s/articleView?id=data.pi_analyze_set_up_simulation_scenario.htm&release=264.0.0&type=5 "Configure a simulation scenario on a Business Process Model and Notation (BPMN) model to predict how a process change affects case duration, waiting time, and cost. Define how cases arrive, how long activities take, which roles do the work, and how cases route.").

A simulation runs against the scenario you defined on a BPMN model and produces a simulated event log. Compare the simulated log against your original log in a dashboard to see the projected effect on case duration, waiting time, and cost before you apply a change to your real process.

1. In the BPMN Editor, open the BPMN model with your saved simulation scenario.
2. Click the **Simulate** icon in the BPMN Editor.
3. Enter a name for the simulated log, and then click **Save**.
    
    Apromore runs the simulation and saves the output as an event log in the same folder as your BPMN model.

![Automation Scenario Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-process_intelligence-264-0-0-production-enus/03e69f77-cbc2-4df9-a1af-069bdf4124c6/images/icon_example.png)

Automation Scenario Example

To test an automation scenario—for example, replacing a human resource with a bot—create a second simulation where you assign the automated task to a new "bot" role with a reduced duration and an always-available timetable. Compare the two simulated logs in a dashboard to quantify the projected time and cost savings. For a worked end-to-end version of this scenario, see [Test Automation and Staffing Changes with Apromore Example](https://help.salesforce.com/s/articleView?id=data.pi_analyze_example_adding_automating_roles.htm&release=264.0.0&type=5 "Use simulations to test the effect of automating a task or adding a resource before changing your real process. To quantify the impact of each change, compare the simulated logs against a reference log in a dashboard.").

After validating a process improvement through simulation, monitor its real-world impact after it's implemented. See [Monitoring Quick Start Guide](https://help.salesforce.com/s/articleView?id=data.pi_about_quick_start_monitor.htm&release=264.0.0&type=5 "Track the health of your business process over time by using dashboards and KPIs.").