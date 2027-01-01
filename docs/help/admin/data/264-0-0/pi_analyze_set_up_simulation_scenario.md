---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 18386d534ba1ac8788b9726054b72cf7b08a20f11af54107bb5cec57166c9fd4
title: Set Up a Simulation Scenario
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/pi_analyze_set_up_simulation_scenario.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.pi_analyze_set_up_simulation_scenario.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b9381a80063e0c85c9ede076a7bafe9efe771505748b3d4bc3800ab524786412
description: Configure a simulation scenario on a Business Process Model and Notation (BPMN) model to predict how a process change affects case duration, waiting time, and cost. Define how cases arrive, how long activities take, which roles do the work, and how cases route.
products:
  - Data 360
release: "264"
---
# Set Up a Simulation Scenario

Configure a simulation scenario on a Business Process Model and Notation (BPMN) model to predict how a process change affects case duration, waiting time, and cost. Define how cases arrive, how long activities take, which roles do the work, and how cases route.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: All Editions of Salesforce supported by <span>Apromore</span>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d7235e55">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d7235e55 ">To set up a simulation scenario:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d7235e55 ">Edit Models</td>

          </tr>
        </tbody>
      </table>

Your workspace has a BPMN model. Discover one from your event log in Process discoverer, or build one manually in the BPMN Editor. See [Business Process Model and Notation (BPMN) Editor](https://help.salesforce.com/s/articleView?id=data.pi_about_ui_tour_bpmn.htm&release=264.0.0&type=5 "The BPMN editor is where you create and edit process models. Open it by double-clicking a process model in the Apromore Portal, or by saving a discovered model from Process discoverer. A BPMN model is a structured, standardized representation of a business process that uses a defined set of shapes, symbols, and connectors. Apromore can discover a BPMN model from an event log or you can build and edit one manually in the BPMN editor.").

A simulation scenario defines the inputs that a simulation runs against. You configure the scenario across the tabs in the Simulation panel, then save it and run the simulation. For what each tab and parameter means and how to choose values, see [Simulation](https://help.salesforce.com/s/articleView?id=data.pi_analyze_simulation.htm&release=264.0.0&type=5 "A simulation is a virtual test run of your process that shows how a change—such as adding resources or automating a task—affects case duration, waiting time, and cost. To find the best improvement, try alternative versions of your process side by side, called what-if scenarios, and compare the results before you apply a change to your real process.").

If you discover the BPMN model from an event log and include simulation parameters, Apromore auto-populates the scenario from the log, and you refine the discovered values in these steps. For the parameters that discovery captures, see [Discovered Simulation Parameters](https://help.salesforce.com/s/articleView?id=data.pi_analyze_discovered_simulation_parameters.htm&release=264.0.0&type=5 "When you discover a Business Process Model and Notation (BPMN) model from an event log and include simulation parameters, Apromore auto-populates the simulation scenario from the log. Learn which parameters discovery captures so that you can refine them.").

1. In the Apromore Portal, open your BPMN model in the BPMN Editor.
2. Click **Simulation** in the right panel.
3. In the **General** tab, set the start date and time, time zone, and currency, the inter-arrival time, and the simulation time frame.
    
    The inter-arrival time sets how often new cases enter the process. The time frame sets how long the run lasts, by duration or by case count.
4. **Optional:** In the **Attributes** tab, click **\+ Add attribute** to define the case and event attributes that cases carry.
    
    Attributes are the data values on each case that gateways and priorities route on.
5. In the **Gateways** tab, click a gateway and set how cases route by probability or by condition.
    
    A gateway is a decision point where a case follows one or more outgoing paths.
6. In the **Tasks** tab, set the duration distribution, optional fixed cost, and role pool for each activity.
    
    The duration distribution models how long the activity takes. The role pool sets which roles can perform it.
7. In the **Roles** tab, click **Add role** to define the roles that perform each task and assign each role a timetable.
    
    A role has a number of resources, a cost per hour, and a timetable that sets when it's available.
8. **Optional:** In the **Timetables** tab, click **Add timetable** to define the time periods that roles work.
    
    A timetable holds one or more timeslots, such as shifts.
9. **Optional:** In the **Events** tab, configure event behaviors, such as a timer intermediate catch event.
    
    Start and end events have no parameters, because they're instantaneous by default.
10. **Optional:** In the **Transition time** tab, click an arc and set a delay in the sequence flow between activities.
    
    Transition times are zero by default.
11. **Optional:** In the **Priorities** tab, click **Add priority** to set case priorities.
    
    A priority is an integer from 1 to 10, where 1 is low and 10 is high.
12. Click **Save**.

After you save the scenario, run the simulation and compare the results. See [Run a Simulation and Compare Results](https://help.salesforce.com/s/articleView?id=data.pi_analyze_run_simulations.htm&release=264.0.0&type=5 "Run a simulation against a Business Process Model and Notation (BPMN) model to produce a simulated event log. Compare that log against your original log in a dashboard to predict how a process change affects case duration, waiting time, and cost.").