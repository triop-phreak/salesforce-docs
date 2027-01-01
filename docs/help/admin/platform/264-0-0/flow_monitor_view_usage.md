---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f4b070deed8201c3787894fcc6546eddc29654d735d319d1df849759077aebc6
title: View Flow Dependencies in the Automation App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/flow_monitor_view_usage.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.flow_monitor_view_usage.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f4dfc7d6bc8485d12ce43b15bdc0c3b16170f3cbb7e583126c2795223d560540
description: Flow versions can call other flows from a Subflow element, and they can call flows and flow approval processes from an Action element. Flow approval process versions and orchestration versions rely on flows to run steps and evaluate complex conditions. To understand the relationships between a flow and the automations that it calls and that call it, view the Usage tab of the Flow Version page or the Flow page in the Automation app.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# View Flow Dependencies in the Automation App

Flow versions can call other flows from a Subflow element, and they can call flows and flow approval processes from an Action element. Flow approval process versions and orchestration versions rely on flows to run steps and evaluate complex conditions. To understand the relationships between a flow and the automations that it calls and that call it, view the Usage tab of the Flow Version page or the Flow page in the Automation app.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.flow_ref_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions and user interfaces that support Flow Builder. Some Flow Builder features integrate with other Salesforce products that require additional licenses.">View supported editions.</a></td></tr></tbody></table>

Flows are related to other automations in 9 ways:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:25%">
        <col style="width:25%">
        <col style="width:25%">
        <col style="width:25%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d186492e64">Relationship</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d186492e67">Page</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d186492e70">list</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d186492e73">Description</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Relationship" class="slds-cell-wrap" style="vertical-align:top;" headers="d186492e64 ">Evaluation Flow</td>

          <td data-label="Page" class="slds-cell-wrap" style="vertical-align:top;" headers="d186492e67 ">Flow</td>

          <td data-label="list" class="slds-cell-wrap" style="vertical-align:top;" headers="d186492e70 ">Used in Orchestration Versions </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d186492e73 ">
            <p>The flow approval process version or orchestration version that uses the
              evaluation flow to determine whether:</p>
            <ul>
              <li>A stage can be completed</li>

              <li>A background step can be started</li>

              <li>An approval step can be started</li>

              <li>An approval step can be completed</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Relationship" class="slds-cell-wrap" style="vertical-align:top;" headers="d186492e64 ">Orchestration Step Action</td>

          <td data-label="Page" class="slds-cell-wrap" style="vertical-align:top;" headers="d186492e67 ">Flow</td>

          <td data-label="list" class="slds-cell-wrap" style="vertical-align:top;" headers="d186492e70 ">Used in Orchestration Versions</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d186492e73 ">
            <ul>
              <li>The flow approval process version or orchestration version that uses the active
                autolaunched flow as a background step’s action.</li>

              <li>The flow approval process version or orchestration version that uses the active
                screen flow as an approval step’s action.</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Relationship" class="slds-cell-wrap" style="vertical-align:top;" headers="d186492e64 ">Request Approval Action</td>

          <td data-label="Page" class="slds-cell-wrap" style="vertical-align:top;" headers="d186492e67 ">Flow Version</td>

          <td data-label="list" class="slds-cell-wrap" style="vertical-align:top;" headers="d186492e70 ">Uses Orchestrations</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d186492e73 ">The active autolaunched flow approval process that the flow version calls from an
            Action element, referencing the Request Approval action.</td>

        </tr>
        <tr class="">
          <td data-label="Relationship" class="slds-cell-wrap" style="vertical-align:top;" headers="d186492e64 ">Screen Action</td>

          <td data-label="Page" class="slds-cell-wrap" style="vertical-align:top;" headers="d186492e67 ">Flow Version</td>

          <td data-label="list" class="slds-cell-wrap" style="vertical-align:top;" headers="d186492e70 ">Uses Flows</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d186492e73 ">The active autolaunched flow that the flow version uses as a screen
            action.</td>

        </tr>
        <tr class="">
          <td data-label="Relationship" class="slds-cell-wrap" style="vertical-align:top;" headers="d186492e64 ">Screen Action</td>

          <td data-label="Page" class="slds-cell-wrap" style="vertical-align:top;" headers="d186492e67 ">Flow</td>

          <td data-label="list" class="slds-cell-wrap" style="vertical-align:top;" headers="d186492e70 ">Used in Flow Versions</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d186492e73 ">The active screen flow version that uses the flow as a screen action.</td>

        </tr>
        <tr class="">
          <td data-label="Relationship" class="slds-cell-wrap" style="vertical-align:top;" headers="d186492e64 ">Slack Send Message to Launch Flow Approval Action</td>

          <td data-label="Page" class="slds-cell-wrap" style="vertical-align:top;" headers="d186492e67 ">Flow Version</td>

          <td data-label="list" class="slds-cell-wrap" style="vertical-align:top;" headers="d186492e70 ">Uses Flows</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d186492e73 ">The active flow that the flow version uses from an Action element, referencing
            the Slack Send Message to Launch Flow Approval action.</td>

        </tr>
        <tr class="">
          <td data-label="Relationship" class="slds-cell-wrap" style="vertical-align:top;" headers="d186492e64 ">Slack Send Message to Launch Flow Approval Action</td>

          <td data-label="Page" class="slds-cell-wrap" style="vertical-align:top;" headers="d186492e67 ">Flow</td>

          <td data-label="list" class="slds-cell-wrap" style="vertical-align:top;" headers="d186492e70 ">Used in Flow Versions</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d186492e73 ">The active flow version that uses the flow from an Action element, referencing
            the Slack Send Message to Launch Flow Approval action.</td>

        </tr>
        <tr class="">
          <td data-label="Relationship" class="slds-cell-wrap" style="vertical-align:top;" headers="d186492e64 ">Subflow Element</td>

          <td data-label="Page" class="slds-cell-wrap" style="vertical-align:top;" headers="d186492e67 ">Flow Version</td>

          <td data-label="list" class="slds-cell-wrap" style="vertical-align:top;" headers="d186492e70 ">Uses Flows</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d186492e73 ">The active flow that the flow version uses from a Subflow element.</td>

        </tr>
        <tr class="">
          <td data-label="Relationship" class="slds-cell-wrap" style="vertical-align:top;" headers="d186492e64 ">Subflow Element</td>

          <td data-label="Page" class="slds-cell-wrap" style="vertical-align:top;" headers="d186492e67 ">Flow </td>

          <td data-label="list" class="slds-cell-wrap" style="vertical-align:top;" headers="d186492e70 ">Used in Flow Versions</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d186492e73 ">The active flow version that uses the flow from a Subflow element.</td>

        </tr>
      </tbody>
    </table>

- **[Determine Automation Usage in a Flow Version](https://help.salesforce.com/s/articleView?id=platform.flow_monitor_view_version_usage.htm&release=264.0.0&type=5)**  
    Flow versions can use other flows from a Subflow element, and they can use flows and flow approval processes from an Action element. To understand the relationships between a flow version and the automations that it uses, view the Usage tab of the Flow Version page in the Approvals app.
- **[Determine Flow Usage in Automation Versions](https://help.salesforce.com/s/articleView?id=platform.flow_monitor_view_flow_usage.htm&release=264.0.0&type=5)**  
    Flow approval process versions and orchestration versions rely on flows to run steps and evaluate complex conditions. Flow versions can use another flow from a Subflow element or an Action element. To understand the relationships between the automation versions that use a flow, view the Usage tab of the Flow page in the Approvals app.
- **[Add the Automation Usage Component to View Flow Dependencies](https://help.salesforce.com/s/articleView?id=platform.flow_monitor_manage_add_usage_component.htm&release=264.0.0&type=5)**  
    The Automation app shows the automations that a flow version uses and the automation versions that use a flow. The Automation app uses the default Flow Version and Flow pages to show this information. If you customized either page, add the Automation Usage component and save the updated page as your org default.