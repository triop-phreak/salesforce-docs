---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3d16108eef01917d448c1e68281cb86689ef04070a2415beccbda527000352a9
title: Launch a Flow from a Workflow Action
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/flow_distribute_system_wf.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.flow_distribute_system_wf.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dfa09232090e9c238cf57e9a01232de6dcd96e2028b3504ba86bdadec27eaee3
description: Create a flow trigger workflow action to launch a flow from workflow rules. With flow triggers, you can automate complex business processes—create flows to perform logic, and have events trigger the flows via workflow rules—without writing code. For example, your flow looks up and assigns the relevant entitlement for a case. Create a flow trigger to launch the flow whenever a case is created, so that all new cases are automatically set with a default entitlement.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Launch a Flow from a Workflow Action

Create a flow trigger workflow action to launch a flow from workflow rules. With flow triggers, you can automate complex business processes—create flows to perform logic, and have events trigger the flows via workflow rules—without writing code. For example, your flow looks up and assigns the relevant entitlement for a case. Create a flow trigger to launch the flow whenever a case is created, so that all new cases are automatically set with a default entitlement.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.flow_ref_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions and user interfaces that support Flow Builder. Some Flow Builder features integrate with other Salesforce products that require additional licenses.">View supported editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d228835e68">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d228835e68 ">To view workflow rules and actions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d228835e68 ">View Setup and Configuration</td>

          </tr>
          <tr class="" id="flow_distribute_system_wf__workflow_perm_create">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d228835e68 ">To create or change workflow rules and actions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d228835e68 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_important.png)

Important Starting in Winter ’23, you can’t create new workflow rules. You can still activate, deactivate, and edit any existing workflow rules. To migrate existing workflow rules, use the [Migrate to Flow tool](https://help.salesforce.com/s/articleView?id=platform.flow_migrate_to_flow.htm&release=264.0.0&type=5 "Use the Migrate to Flow tool to convert your Process Builder processes and workflow rules into Flow Builder, including scheduled actions. The tool also supports partial migration of processes for most actions."). For new automations, create flows in [Flow Builder](https://help.salesforce.com/s/articleView?id=platform.flow.htm&release=264.0.0&type=5 "Automation reduces repetitive work and helps your team complete tasks faster and more accurately. With Flow Builder, you can build simple or complex automations, forms, and guided experiences with no code. You can add forms to Salesforce pages and Experience sites, and launch flows using buttons, record triggers, or schedules.").

Before you begin, review the special behavior and limitations of flow triggers. See [Flow Trigger Considerations (Pilot)](https://help.salesforce.com/s/articleView?id=platform.workflow_flow_action_considerations.htm&release=264.0.0&type=5 "Flow trigger workflow actions have special behaviors and limitations.").

To set up a workflow rule to launch a flow:

1. Create and activate the autolaunched flow to launch from this workflow action.
2. Create the workflow rule that you plan to add this workflow action to.
3. [Define the flow trigger.](https://help.salesforce.com/s/articleView?id=platform.flow_distribute_system_wf_define.htm&release=264.0.0&type=5 "After you create an autolaunched flow, create a flow trigger to launch that flow as part of a workflow rule.")
4. [Associate the flow trigger to the workflow rule.](https://help.salesforce.com/s/articleView?id=platform.flow_distribute_system_wf_associate.htm&release=264.0.0&type=5 "Add the flow trigger as an immediate action on your workflow rule.")

- **[Define a Flow Trigger](https://help.salesforce.com/s/articleView?id=platform.flow_distribute_system_wf_define.htm&release=264.0.0&type=5)**  
    After you create an autolaunched flow, create a flow trigger to launch that flow as part of a workflow rule.
- **[Associate the Flow Trigger with a Workflow Rule](https://help.salesforce.com/s/articleView?id=platform.flow_distribute_system_wf_associate.htm&release=264.0.0&type=5)**  
    Add the flow trigger as an immediate action on your workflow rule.