---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 116ef42c3f732a6f4cd4fe9283324a649bb34855b53814332f79f62495716afc
title: Assign Prospects to an Engagement Agent with a Flow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/sales_agent_sdr_auto_assign_w_flow.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.sales_agent_sdr_auto_assign_w_flow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dbf208481a34a8da7fc1b3f7a48fb650a0c4fdea21c65835139daba3bae53338
description: Agentforce Engagement includes an invocable action called Assign Target to SDR. With invocable actions, you can perform complex tasks in Salesforce just by calling the action. To assign prospects to an Engagement agent automatically, you can create a flow that calls this invocable action.
products:
  - Sales Cloud
  - Agentforce
release: "264"
---
# Assign Prospects to an Engagement Agent with a Flow

Agentforce Engagement includes an invocable action called Assign Target to SDR. With invocable actions, you can perform complex tasks in Salesforce just by calling the action. To assign prospects to an Engagement agent automatically, you can create a flow that calls this invocable action.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> editions with Sales and Einstein for Sales.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d9113e65">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d9113e65 ">To create a flow:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d9113e65 ">Manage Flows</td>

          </tr>
        </tbody>
      </table>

Use Flow Builder to create your flow and call the Assign Target to SDR action from an Action element in the flow. Build a flow that assigns the prospects you want to an agent under the conditions you select.

When you call the invocable action, you include an agent ID and a list of prospect record IDs you want to assign to the agent. The action assigns the prospects and returns a list of the assignment successes and failures.

The action performs these steps:

- Confirms that the agent specified in the action call exists.
- Checks that the prospects meet the requirements for assignment to an Engagement agent.
    - The list includes no more than 200 prospect records.
    - The prospect record owners have the Use Engagement Agent or Configure Engagement Agent permission.
    - The record owners have email and Inbox permissions.
    - Checks for duplicate targets in the list and targets already assigned to an Engagement agent.
- Assigns the prospects to the agent, which includes adding them to the agent’s Sales Engagement cadence. The agent uses this cadence to orchestrate its email outreach and responses to prospects. The action assigns these cadence targets to the agent, or if the agent has Send as Seller turned on, to the prospect record owner.

To use the Assign Target to SDR action, you need:

- Agentforce Engagement turned on.
- The Salesforce user calling the action has one of these two permissions:
    - Use Engagement Agent, plus ownership of the lead, contact, or person account.
    - Configure Engagement Agent, plus read access to the lead, contact, or person account.

**Invocable Action Reference**

- **Label:** Assign Target to SDR
- **API name:** `assignTargetToSdr`
- **Category:** Agentforce SDR
- **Description:** Assigns a lead, contact, or person account record to an Engagement agent for email outreach.
- **Support for partial failures:** Yes. If you assign a list of targets and any fail validation, the system still assigns the other targets to the agent.
- **Bulk limit:** 200 targets per action call.

**Input Parameters**

- **Target ID (targetId)—required.** The ID of the contact, lead, or person account to assign. Person account IDs are converted automatically to their underlying contact record ID.
- **Bot Definition ID (botDefinitionId)—required.** The ID of the specific SDR bot definition (agent) to assign the target to.

**Output Parameters**

- **Error (errorMessage).** The error returned when an assignment fails. This field is empty for each prospect successfully assigned. In Flow Builder, map this output field to a variable so you can branch your flow if failures occur. In Apex, check the standard `isSuccess()` or `getErrors()` result of the invocable action call.

To add the invocable action to a flow:

1. In Flow Builder, click the plus icon where you want the action to run, and select Action from the **Add to Flow** menu, in the Interaction category. You can use the action in all types of flows.![Adding an action to a flow.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_agents-264-0-0-production-enus/1b427b8d-12f8-44b5-b3b1-3ffac869197d/sales_agents/images/sales_agent_sdr_flow_build_1.png)
2. In the Action field, search for and select **Assign Target to SDR**. Remember not to select the similarly named Assign Target to Cadence action.![Choosing the Assign Target to SDR action.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_agents-264-0-0-production-enus/1b427b8d-12f8-44b5-b3b1-3ffac869197d/sales_agents/images/sales_agent_sdr_flow_build_2.png)
3. Set the input values: Target ID (required) and Bot Definition ID. Optionally, store the error output in a flow variable so you can handle any failures explicitly.![Setting the input values for the flow.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_agents-264-0-0-production-enus/1b427b8d-12f8-44b5-b3b1-3ffac869197d/sales_agents/images/sales_agent_sdr_flow_build_3.png)
4. Save and activate the flow.

**Limits and Best Practices**

- Include up to 200 targets per call. Divide larger lists across multiple invocations.
- Avoid failures by ensuring each action call includes no duplicate target IDs.
- Always check the Error output (`isSuccess()` or `getErrors()` in Apex). Because the action doesn’t roll back upon errors, some records in a list can succeed while others fail.

#### See Also

- [../../../../../platform/help/en-us/platform\_automation/topics/flow/about/automate\_flow\_about.xml](https://help.salesforce.com/platform/help/en-us/platform_automation/topics/flow/about/automate_flow_about.xml)
- [../../../../../platform/help/en-us/platform\_automation/topics/flow/build/flow\_build.xml](https://help.salesforce.com/platform/help/en-us/platform_automation/topics/flow/build/flow_build.xml)