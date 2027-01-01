---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e709e0981af2f3e3b3417f3cf570a3ee08f252c4f79e877f032a947d7c14b441
title: Flows in Setup with Agentforce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/setup_agentforce_flows.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.setup_agentforce_flows.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 60cda14d7be2bf4609008701b25b1bea819b68f6baf58d5941b1b112db61448a
description: Use Agentforce to create, list, and summarize flows using natural language commands.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Flows in Setup with Agentforce

Use Agentforce to create, list, and summarize flows using natural language commands.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited, and Developer</strong> Editions with <strong>Foundations</strong> or <strong>Agentforce 1</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d166081e76">User Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d166081e76 ">To use Setup with Agentforce:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d166081e76 ">
            <p>The required permissions for Setup with Agentforce. See <a href="https://help.salesforce.com/s/articleView?id=xcloud.setup_agentforce_permissions.htm&amp;release=264.0.0&amp;type=5" title="Review access requirements for Setup with Agentforce and how to configure this access for users. All users must be assigned permissions to turn on or use the Setup agent.">Grant Permissions to Use Setup with Agentforce</a>.</p>
            <p>AND</p>
            <p style="margin-bottom:0;">The required permissions for the task listed in the
              table.</p>
          </td>

        </tr>
      </tbody>
    </table>

Agentforce can help you with these tasks and requests related to flow automations.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:25%">
          <col style="width:50%">
          <col style="width:25%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d166081e125">Supported Task</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d166081e128">Example Requests</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d166081e131">Additional Required User Permissions</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Supported Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d166081e125 ">Get information on supported tasks for flow automations</td>

            <td data-label="Example Requests" class="slds-cell-wrap" style="vertical-align:top;" headers="d166081e128 ">
              <ul>
                <li>“What can you do related to flows?”</li>

                <li>“How can you help me with flows?”</li>

              </ul>
            </td>

            <td data-label="Additional Required User Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d166081e131 ">None</td>

          </tr>
          <tr class="">
            <td data-label="Supported Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d166081e125 ">Create a flow for specific use cases</td>

            <td data-label="Example Requests" class="slds-cell-wrap" style="vertical-align:top;" headers="d166081e128 ">
              <ul>
                <li>“Create a before-save record triggered flow that sets the status of newly
                  created cases to Escalated.”</li>

                <li>“Create a record triggered flow that starts when an account is updated and
                  copies the account's phone number to all related contacts.”</li>

              </ul>
            </td>

            <td data-label="Additional Required User Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d166081e131 ">
              <p style="margin-bottom:0;">Manage Flow</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Supported Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d166081e125 ">Summarize a flow based on the flow label or API name</td>

            <td data-label="Example Requests" class="slds-cell-wrap" style="vertical-align:top;" headers="d166081e128 ">
              <ul>
                <li>“Summarize a flow that mentions the Opportunity object in its label.”</li>

                <li>“Summarize a flow that has ActiveDeliveryTime in the flow name.”</li>

                <li>“Summarize the flow get_case_by_id”</li>

              </ul>
            </td>

            <td data-label="Additional Required User Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d166081e131 ">
              <p style="margin-bottom:0;">Manage Flow</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Supported Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d166081e125 ">Retrieve flows based on specific filter criteria such as Progress Status, Flow
              Type, and Last Modified Date</td>

            <td data-label="Example Requests" class="slds-cell-wrap" style="vertical-align:top;" headers="d166081e128 ">
              <ul>
                <li>“Show me all the active flows created in the last two days.”</li>

                <li>“Show me all the flows that are currently in the Draft status.”</li>

              </ul>
            </td>

            <td data-label="Additional Required User Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d166081e131 ">
              <p style="margin-bottom:0;">Manage Flow</p>
            </td>

          </tr>
        </tbody>
      </table>

## Flow Considerations

- In prompts related to creating a flow, you must specify the intended purpose of the flow.
- Setup with Agentforce can create only autolaunched, record-triggered, and schedule-triggered flows.