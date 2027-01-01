---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d84b2b649b95366b33138275e041272740af1853c900d72f90dad019b14a7f57
title: Test Automation and Staffing Changes with Apromore Example
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/pi_analyze_example_adding_automating_roles.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.pi_analyze_example_adding_automating_roles.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 984369ca22afe94ef40ba9f4632df3a7f970955bc46660d60c2ec9e6b2ab0071
description: Use simulations to test the effect of automating a task or adding a resource before changing your real process. To quantify the impact of each change, compare the simulated logs against a reference log in a dashboard.
products:
  - Data 360
release: "264"
---
# Test Automation and Staffing Changes with Apromore Example

Use simulations to test the effect of automating a task or adding a resource before changing your real process. To quantify the impact of each change, compare the simulated logs against a reference log in a dashboard.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: All Editions of Salesforce supported by <span>Apromore</span>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d11340e58">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d11340e58 ">To run simulations:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d11340e58 ">Simulate models</td>

          </tr>
        </tbody>
      </table>

Before you discover the model, define cost centers and a working calendar for your event log. Cost centers assign an hourly cost to each role. The calendar defines working hours, for example, 9 AM to 5 PM, Monday through Friday. Without a calendar, the simulation assumes that all roles work 24 hours a day, 7 days a week. For the full procedure to manage calendars, set up cost centers, and filter the log, see [Discover the Process Model](https://help.salesforce.com/s/articleView?id=data.pi_visualize_discover_process_model.htm&release=264.0.0&type=5 "Generate a process map or Business Process Model and Notation (BPMN) model from your event log and explore it by using overlays, perspectives, abstraction settings, and filters.").

With simulations, you run what-if scenarios against a copy of your process model. In this example, you test two changes: automating a task by assigning it to a bot and adding a resource to reduce waiting time. You compare each simulated log against a reference log in a dashboard to quantify the effect.

1. Discover and save a BPMN model with simulation parameters.
    
    1. Open the event log in Process discoverer.
    2. In the **Visualization settings** tab, use the slider to switch from **Process map** to **BPMN model**.
    3. From the **Save** dropdown menu, select **Save BPMN model**.
    4. Enter a name, description, and version, select **Include simulation parameters**, and click **OK**.
    
    This model is your baseline for all simulations. For more information about discovering and saving a BPMN model, see [Create a BPMN Model](https://help.salesforce.com/s/articleView?id=data.pi_visualize_create_bpmn.htm&release=264.0.0&type=5 "Build a structured Business Process Model and Notation (BPMN) model from your event log.").
2. Simulate the current process to create a reference log.
    
    1. Open the model in the BPMN Editor and click the **Simulate** icon.
    2. Enter a name for your reference log, for example, Procure-to-Pay reference, and click **Save**.
    
    This log represents the process as it is today.
3. Simulate automating a task.
    1. Open the BPMN model in the BPMN Editor and click **Simulation** in the right panel.
    2. On the **Roles** tab, click **Add role**. Set **Role type** to **Single role** and enter a role name, for example, bot. Assign a **Timetable** whose timeslots span the full day across all days so the bot is always available, and set its **Cost per hour**.
        
        Use **Single role** for a job title held by one or more resources that perform the same tasks. Use **Role group** when multiple roles perform one or more tasks together.
        
        Optionally, model how realistically the role works.
        
        - **Performance handicap (%)**—a percentage that makes the role take longer than the assigned duration. For example, a handicap of 10 makes a 15-minute activity take 15 + (15 × 10%) = 16.5 minutes.
        - **Maximum allowed overtime (in minutes)**—the time a resource can work past the end of its shift to finish an activity rather than postpone it.
    3. On the **Tasks** tab, select the task that you want to automate. Click **Add Role** to open the **Add roles to task** window, assign the bot role, and remove the current human role. Set the task duration distribution to the expected automated time—for example, a **Fixed Duration** with a **Value** of 30 and a **Time unit** of Minutes.
        
        To capture a per-task cost that the automation incurs, enter an amount in the **Fixed cost** field, for example, 5 euros.
    4. Click the **Simulate** icon and save the output, for example, Procure-to-Pay with automation.
4. Simulate adding a resource.
    1. Open the BPMN model and click **Simulation** in the right panel. On the **Roles** tab, select the role that is overloaded and increase its **Resources** by one.
    2. Click the **Simulate** icon and save the output, for example, Procure-to-Pay extra resource.

After validating a process improvement through simulation, monitor its real-world impact after it's implemented. See [Monitoring Quick Start Guide](https://help.salesforce.com/s/articleView?id=data.pi_about_quick_start_monitor.htm&release=264.0.0&type=5 "Track the health of your business process over time by using dashboards and KPIs.").

To run these same what-if scenarios in plain language instead of editing the model by hand, ask Agentforce. See [Run What-If Scenarios with Agentforce](https://help.salesforce.com/s/articleView?id=data.pi_analyze_example_agentforce_what_if.htm&release=264.0.0&type=5 "Ask Agentforce to run automation and staffing what-if scenarios in plain language instead of editing the process model by hand.").