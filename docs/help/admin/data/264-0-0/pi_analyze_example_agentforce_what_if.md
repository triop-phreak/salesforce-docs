---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5035129b1565e9b5ee02cbee87c270999f0aaefe38d3858e3d5b0c00fb1829a0
title: Run What-If Scenarios with Agentforce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/pi_analyze_example_agentforce_what_if.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.pi_analyze_example_agentforce_what_if.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f4248bccbdce788b65a6c6944dfc4973accbd4e0b5df816fe62f7456a1a4bc93
description: Ask Agentforce to run automation and staffing what-if scenarios in plain language instead of editing the process model by hand.
products:
  - Data 360
release: "264"
---
# Run What-If Scenarios with Agentforce

Ask Agentforce to run automation and staffing what-if scenarios in plain language instead of editing the process model by hand.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: All Editions of Salesforce supported by <span>Apromore</span>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d32105e60">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d32105e60 ">To run what-if scenarios with <span>Agentforce</span>:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d32105e60 ">Use Agentforce</td>

          </tr>
        </tbody>
      </table>

Agentforce requires both the Salesforce LLM service turned on for your org and the Use Agentforce permission, so it's unavailable until both are turned on. To turn on the LLM service or grant the permission, contact your Salesforce account executive or customer support. The daily prompt limit is configurable and defaults to 50 prompts per day per user. To change the limit, contact support.

You need a discovered Business Process Model and Notation (BPMN) model with simulation parameters saved. See [Create a BPMN Model](https://help.salesforce.com/s/articleView?id=data.pi_visualize_create_bpmn.htm&release=264.0.0&type=5 "Build a structured Business Process Model and Notation (BPMN) model from your event log.").

You describe a change in plain language—such as automating a task or adding a resource—and Agentforce runs the simulation in the background and returns the result. For the manual version of this procedure, see [Test Automation and Staffing Changes with Apromore Example](https://help.salesforce.com/s/articleView?id=data.pi_analyze_example_adding_automating_roles.htm&release=264.0.0&type=5 "Use simulations to test the effect of automating a task or adding a resource before changing your real process. To quantify the impact of each change, compare the simulated logs against a reference log in a dashboard.").

1. In Process discoverer, click **Agentforce**, and then describe the change in plain language.
    
    For example, fully automate an activity, automate an activity by a percentage such as 60%, or add full-time equivalents (FTEs) to a role. Agentforce runs the simulation in the background and returns the result, formatting answers in tables, using bold text for key information, and listing items as bullet points.
2. To compare a scenario against a calibrated model, click the **Add baseline model** icon, select your reference model, and then click **Select**.
    
    The attached model appears in the chat window, and Agentforce uses its simulation results as the baseline. Results from the baseline are tagged "Before." To swap the baseline, click the **Add baseline model** icon again and attach a different model. To remove the attachment and use the uncalibrated default baseline, click the **Remove** icon (X).

![Combine or Compare Scenarios in a Single Query](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-process_intelligence-264-0-0-production-enus/03e69f77-cbc2-4df9-a1af-069bdf4124c6/images/icon_example.png)

Combine or Compare Scenarios in a Single Query

Ask about more than one change at once—for example, demand increasing by 20% and adding two FTEs to a role. Or ask Agentforce to compare two what-if scenarios, such as adding two FTEs to the Purchasing Agent role versus the Purchasing Manager role. Agentforce runs both simulations in the background and compares the results.

After validating a process improvement, monitor its real-world impact after it's implemented. See [Monitoring Quick Start Guide](https://help.salesforce.com/s/articleView?id=data.pi_about_quick_start_monitor.htm&release=264.0.0&type=5 "Track the health of your business process over time by using dashboards and KPIs.").