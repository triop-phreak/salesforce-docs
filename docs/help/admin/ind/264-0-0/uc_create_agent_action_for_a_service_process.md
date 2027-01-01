---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b8365e75c5ddb3e10a5be3318a93df7cc2e24c501edaf497c21ea7aa1d91c19d
title: Associate an Agent Action with a Service Process
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/uc_create_agent_action_for_a_service_process.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.uc_create_agent_action_for_a_service_process.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 58402b6582227719f453f9e4ee6b3d5d3917ba4f511d73f606a67e560ff7cec3
description: Add an existing agent action to a service process or create an action for submitting a service catalog request through Agentforce. At runtime, the action creates a Case, Incident, or Service Request record based on the process type configured for the service process.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Associate an Agent Action with a Service Process

Add an existing agent action to a service process or create an action for submitting a service catalog request through Agentforce. At runtime, the action creates a Case, Incident, or Service Request record based on the process type configured for the service process.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.uc_editions_and_permissions.htm&amp;release=264.0.0&amp;type=5" title="Review the required permissions for Unified Catalog and learn how to assign them based on user roles.">View supported product editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d6267e61">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d6267e61 ">To associate an agent action with a service process:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d6267e61 ">
              <p>Unified Catalog Designer </p>
              <p>OR</p>
              <p style="margin-bottom:0;">Unified Catalog Admin</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d6267e61 ">To add an agent action to an Agentforce agent:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d6267e61 ">
              <p>Manage Agentforce Employee Agents </p>
              <p>AND</p>
              <p>Manage AI Agents</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Customize
                Application</p>
            </td>

          </tr>
        </tbody>
      </table>

Before associating an agent action, create the service process and deactivate it.

- **[Service Process Agent Action Considerations and Limitations](https://help.salesforce.com/s/articleView?id=ind.uc_service_process_agent_action_considerations_and_limitations.htm&release=264.0.0&type=5)**  
    Review the supported service process attributes, generated flow behavior, and requestor experience before creating an agent action for a service process. Agent actions don’t support list-of-maps attributes, context variables, picklist values as a distinct data type, or service processes that include product selections.

## Add an Existing Agent Action to a Service Process

1. From the Service Processes tab, open the service process to which you want to add an agent action.
2. Configure the required information on each tab. Click **Next** until you reach the Agent Action tab.
3. On the Agent Action tab, click **Add Existing Agent Action**.
4. On the Select an Agent Action page, search for and select an agent action.
5. Click **Continue**.
6. Save the service process.
7. Activate the service process.

The agent action is associated with the active service process.

## Create an Agent Action for a Service Process

1. From the Service Processes tab, open the service process for which you want to create an agent action.
2. Configure the required information on each tab. Click **Next** until you reach the Agent Action tab.
3. On the Agent Action tab, click **New Agent Action**.
4. Enter a name and description for the new agent action, and then confirm your entries.
    
    A system-generated autolaunched flow is created with a draft status. The agent action uses this flow to submit the service catalog request.
5. Click **Open in Flow Builder** to review the generated flow and its invocable action.
6. If needed, update the variables defined in the source service process or add custom variables.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-unified_catalog-264-0-0-production-enus/97738293-4cdf-4a91-bbf7-2f78a7a4b015/images/icon_note.png)
    
    Note Don’t rename flow variable API names. The generated action uses them to identify service process attributes.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-unified_catalog-264-0-0-production-enus/97738293-4cdf-4a91-bbf7-2f78a7a4b015/images/icon_note.png)
    
    Note Currency, number, and percentage variables in the generated draft flow have a default scale of `0`. Change the scale as needed before activating the flow.
7. Activate the flow.
8. Return to the service process, and then click **Create Agent Action**.
9. To review or modify the action instructions, click **Open in Agent Studio**.
10. Save the service process, activate the agent action, and then activate the service process.

The new agent action is associated with the active service process.

## Add the Agent Action to an Agentforce Agent

1. From the App Launcher, search for and select **Agentforce Agents**.
2. Open the agent to which you want to add the agent action, and then click **Open in Builder**.
3. If your agent is active, deactivate it.
4. From the sidebar, select **Subagents**.
5. Add the agent action:
    - To add the action to a new subagent, enter the subagent details and associate the agent action.
    - To add the action to an existing subagent, on the subagent’s Actions tab, use the asset library to find and add the agent action.
6. Save your changes.
7. Activate the agent.

When a user submits a service catalog request through the agent, the agent action creates a Case, Incident, or Service Request record based on the process type configured for the service process.

See [Service Process Agent Action Considerations and Limitations](https://help.salesforce.com/s/articleView?id=ind.uc_service_process_agent_action_considerations_and_limitations.htm&release=264.0.0&type=5 "Review the supported service process attributes, generated flow behavior, and requestor experience before creating an agent action for a service process. Agent actions don’t support list-of-maps attributes, context variables, picklist values as a distinct data type, or service processes that include product selections.").