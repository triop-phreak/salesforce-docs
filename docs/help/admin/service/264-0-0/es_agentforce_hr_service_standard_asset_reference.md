---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e19d055e68118b0a95700b7c02ede9489acb770e01077153e238445fd8c469ab
title: Standard Agentforce Assets Reference for HR Service
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/es_agentforce_hr_service_standard_asset_reference.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.es_agentforce_hr_service_standard_asset_reference.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e0673e4953c6644a56a9eef98736fba3a396b11beb530aa262c774451f5d3c63
description: The HR Service template includes preconfigured subagents and actions designed to address employee requests. How you deploy these assets depends on whether you are using the Flow Connector model or the custom integration model.
products:
  - Service Cloud
release: "264"
---
# Standard Agentforce Assets Reference for HR Service

The HR Service template includes preconfigured subagents and actions designed to address employee requests. How you deploy these assets depends on whether you are using the Flow Connector model or the custom integration model.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

To give you maximum flexibility in how you connect to your external systems, we offer two distinct setup models. You can leverage our Flow Connector path for native, no-code connectivity or use the Standalone path for custom integrations. The Standalone path also extends to the new Agentforce Studio for a streamlined builder experience.

Before configuring assets, identify the implementation model that fits your HR ecosystem.

**Flow Connector Model (No-Code)**

The Flow Connector model uses MuleSoft for Flow to provide native, no-code connectivity to external systems. This streamlined path removes the need for custom middleware development. Because each external system stores data differently, connectivity behaves according to the specific triggers and actions available on the connector's reference page.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/images/icon_note.png)

Note

For out of the box SCI workflows and Agent Tools that use Flow connectors, configure employee ID mapping whenever a flow needs to match employee identifiers between Salesforce and an external system. For example, this applies to the BambooHR connector with the Create Goal, Update Goals, and Get Goals Agent Tools, and to any other SCI workflow or agent tool that depends on external ID mapping.

Salesforce can resolve Salesforce IDs within Salesforce. To map a Salesforce ID to an external employee ID, such as a BambooHR employee ID, configure ID mapping because each system uses different identifiers.

Choose one of these approaches:

- Store Salesforce and external employee ID pairs in the External Internal ID Mapping object.
- Implement a custom ID mapping solution in your integration.
- For standard flows, use Flow override to add connector and mapping logic. Keep the same Flow API name, and don't change flow input or output parameters. Changing flow input or output parameters can break the associated agent tool reference.

**Standalone Integration Model (Custom)**

The standalone model uses custom-built MuleSoft applications to bridge Salesforce with your external systems. This model currently supports two configuration environments:

- **Agentforce Studio Builder:** The new, unified workspace for the agent lifecycle. Most existing standalone subagents and Actions (like Direct Deposit and Expense Management) are now available here for a more streamlined configuration experience. See [Access Agentforce Studio and the New Agentforce Builder](https://help.salesforce.com/s/articleView?id=ai.agent_builder_studio.htm&language=en_US).
- **Legacy Standard Setup:** The configuration path for standalone assets accessible through the legacy Agentforce Builder interface. These actions continue to utilize a custom Mule application for robust, third-party connectivity.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:11.11111111111111%">
          <col style="width:11.11111111111111%">
          <col style="width:16.666666666666664%">
          <col style="width:16.666666666666664%">
          <col style="width:22.22222222222222%">
          <col style="width:22.22222222222222%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d181268e128">Model</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d181268e131">Setup Path</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d181268e134">Available Subagents (Topics)</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d181268e137">Subagents Associated with Individual Agent Templates</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d181268e140">Available Actions</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d181268e144">Associated SCIs (Service Catalog Items)</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Model" class="slds-cell-wrap" rowspan="7" style="vertical-align:top;" headers="d181268e128 ">Flow Connector Model</td>

            <td data-label="Setup Path" class="slds-cell-wrap" rowspan="7" style="vertical-align:top;" headers="d181268e131 ">Minimal configuration.</td>

            <td data-label="Available Subagents (Topics)" class="slds-cell-wrap" style="vertical-align:top;" headers="d181268e134 ">Employee Goal Management Subagent</td>

            <td data-label="Subagents Associated with Individual Agent Templates" class="slds-cell-wrap" style="vertical-align:top;" headers="d181268e137 ">Goal Management Agent</td>

            <td data-label="Available Actions" class="slds-cell-wrap" style="vertical-align:top;" headers="d181268e140 ">
              <p>Ready to use with BambooHR right away and flexible enough to connect with virtually any third-party system.</p>
              <ul>
                <li>Create Performance Goal Action</li>

                <li>Update Performance Goal Action</li>

                <li>Get Performance Goals Action</li>

                <li>Delete Performance Goal Action</li>

                <li>Get Performance Summary Action</li>

                <li>Create Self Appraisal Action</li>

              </ul>
            </td>

            <td data-label="Associated SCIs (Service Catalog Items)" class="slds-cell-wrap" style="vertical-align:top;" headers="d181268e144 ">
              <ul>
                <li>Manage Performance Goals (Create)</li>

                <li>Manage Performance Goals (Update)</li>

                <li>Manage Performance Goals (Delete)</li>

              </ul>
              <p style="margin-bottom:0;"><strong>Note:</strong> SCI association is available for non-Get actions.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Available Subagents (Topics)" class="slds-cell-wrap" style="vertical-align:top;" headers="d181268e134 ">Compensation and Rewards Management Subagent</td>

            <td data-label="Subagents Associated with Individual Agent Templates" class="slds-cell-wrap" style="vertical-align:top;" headers="d181268e137 ">Employee Compensation Agent</td>

            <td data-label="Available Actions" class="slds-cell-wrap" style="vertical-align:top;" headers="d181268e140 ">View Salary And Total Rewards</td>

            <td data-label="Associated SCIs (Service Catalog Items)" class="slds-cell-wrap" style="vertical-align:top;" headers="d181268e144 ">
              <p style="margin-bottom:0;">No SCI for this.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Available Subagents (Topics)" class="slds-cell-wrap" style="vertical-align:top;" headers="d181268e134 ">Employee Payroll Management Subagent</td>

            <td data-label="Subagents Associated with Individual Agent Templates" class="slds-cell-wrap" style="vertical-align:top;" headers="d181268e137 ">Employee Payroll Agent</td>

            <td data-label="Available Actions" class="slds-cell-wrap" style="vertical-align:top;" headers="d181268e140 ">
              <ul>
                <li>Get Pay Period Action</li>

                <li>Get Worker Paychecks Action</li>

                <li>Get Payroll Discrepancy Action</li>

                <li>Verify Pay Adjustments Action</li>

                <li>Report Payroll Discrepancy Action</li>

              </ul>
            </td>

            <td data-label="Associated SCIs (Service Catalog Items)" class="slds-cell-wrap" style="vertical-align:top;" headers="d181268e144 ">
              <p>Payroll Discrepancy</p>
              <p style="margin-bottom:0;"><strong>Note:</strong> SCI association is available for non-Get actions.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Available Subagents (Topics)" class="slds-cell-wrap" style="vertical-align:top;" headers="d181268e134 ">Paychex Direct Deposit Management Subagent</td>

            <td data-label="Subagents Associated with Individual Agent Templates" class="slds-cell-wrap" style="vertical-align:top;" headers="d181268e137 ">Employee Payroll Agent</td>

            <td data-label="Available Actions" class="slds-cell-wrap" style="vertical-align:top;" headers="d181268e140 ">
              <ul>
                <li>Get Worker Direct Deposits Action</li>

                <li>Change Direct Deposit Allocation Action</li>

              </ul>
            </td>

            <td data-label="Associated SCIs (Service Catalog Items)" class="slds-cell-wrap" style="vertical-align:top;" headers="d181268e144 ">
              <p>Change Direct Deposit Allocation</p>
              <p style="margin-bottom:0;"><strong>Note:</strong> SCI association is available for non-Get actions.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Available Subagents (Topics)" class="slds-cell-wrap" style="vertical-align:top;" headers="d181268e134 ">Manage Employee Tasks Subagent</td>

            <td data-label="Subagents Associated with Individual Agent Templates" class="slds-cell-wrap" style="vertical-align:top;" headers="d181268e137 ">Employee Task Management Agent</td>

            <td data-label="Available Actions" class="slds-cell-wrap" style="vertical-align:top;" headers="d181268e140 ">
              <ul>
                <li>Get Open Tasks For Employee Action</li>

                <li>Mark Task As Complete Action</li>

              </ul>
            </td>

            <td data-label="Associated SCIs (Service Catalog Items)" class="slds-cell-wrap" style="vertical-align:top;" headers="d181268e144 ">
              <p>Mark Task As Complete</p>
              <p style="margin-bottom:0;"><strong>Note:</strong> SCI association is available for non-Get actions.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Available Subagents (Topics)" class="slds-cell-wrap" style="vertical-align:top;" headers="d181268e134 ">Shift Swap Subagent</td>

            <td data-label="Subagents Associated with Individual Agent Templates" class="slds-cell-wrap" style="vertical-align:top;" headers="d181268e137 ">Time, Attendance &amp; Scheduling Agent</td>

            <td data-label="Available Actions" class="slds-cell-wrap" style="vertical-align:top;" headers="d181268e140 ">
              <ul>
                <li>Get Employees For Shift Swap</li>

                <li>Swap Shifts</li>

              </ul>
            </td>

            <td data-label="Associated SCIs (Service Catalog Items)" class="slds-cell-wrap" style="vertical-align:top;" headers="d181268e144 ">
              <p>Swap Shifts</p>
              <p style="margin-bottom:0;"><strong>Note:</strong> SCI association is available for non-Get actions.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Available Subagents (Topics)" class="slds-cell-wrap" style="vertical-align:top;" headers="d181268e134 ">Anomaly Correction (Missed Punches) Subagent</td>

            <td data-label="Subagents Associated with Individual Agent Templates" class="slds-cell-wrap" style="vertical-align:top;" headers="d181268e137 ">Time, Attendance &amp; Scheduling Agent</td>

            <td data-label="Available Actions" class="slds-cell-wrap" style="vertical-align:top;" headers="d181268e140 ">Correct Missed Punch</td>

            <td data-label="Associated SCIs (Service Catalog Items)" class="slds-cell-wrap" style="vertical-align:top;" headers="d181268e144 ">Missed Punch</td>

          </tr>
          <tr class="">
            <td data-label="Model" class="slds-cell-wrap" style="vertical-align:top;" headers="d181268e128 ">Subagents and Actions on new Agentforce Studio</td>

            <td data-label="Setup Path" class="slds-cell-wrap" style="vertical-align:top;" headers="d181268e131 ">Requires configuration. Some subagents and actions require a custom Mule application for third-party system integration. See the Available Subagents (Topics) and Available Actions columns for details.</td>

            <td data-label="Available Subagents (Topics)" class="slds-cell-wrap" style="vertical-align:top;" headers="d181268e134 ">
              <p>Requires Mule App Integration:</p>
              <ul>
                <li>Employee Leave Management Subagent</li>

                <li>Employee Expense Management Subagent</li>

                <li>Employee Direct Deposit Management Subagent</li>

                <li>Employee Profile Management Subagent</li>

              </ul>
              <p>Standalone (No Mule App Required):</p>
              <ul>
                <li>Employee Enablement Program Subagent</li>

                <li>HR Service Confidential Case Management Subagent</li>

                <li>Onboarding Wizards Subagent</li>

                <li>Manage Employee Cases Subagent</li>

              </ul>
            </td>

            <td data-label="Subagents Associated with Individual Agent Templates" class="slds-cell-wrap" style="vertical-align:top;" headers="d181268e137 ">
              <ul>
                <li>Employee Leave Agent</li>

                <li>Employee Expense Management Agent</li>

                <li>Direct Deposit Management Agent</li>

                <li>Employee Profile Management</li>

                <li>Employee Enablement Program Agent</li>

                <li>HR Service Agent (for HR Service Confidential Case Management Subagent and Manage Employee Cases Subagent)</li>

                <li>Onboarding Wizards Agent</li>

              </ul>
            </td>

            <td data-label="Available Actions" class="slds-cell-wrap" style="vertical-align:top;" headers="d181268e140 ">
              <p>Requires Mule App Integration:</p>
              <ul>
                <li>Get Leave Balance Action</li>

                <li>Apply For Leave Action</li>

                <li>Get Expense Items Action</li>

                <li>Get Past Expense Reports Action</li>

                <li>Submit Expense Report Action</li>

                <li>Get Direct Deposit Details Action</li>

                <li>Submit Direct Deposit Details Action</li>

              </ul>
              <p>Standalone (No Mule App Required):</p>
              <ul>
                <li>Get Enablement Program Action</li>

                <li>Create Confidential Complaint Action</li>

                <li>Get User Profile Details Action</li>

                <li>Get All Onboarding Wizards Action</li>

                <li>Create Employee Case Action</li>

                <li>Get Employee Cases Action</li>

                <li>Get Employee Case By ID Action</li>

                <li>Create Case Comment Action</li>

                <li>Close Employee Case Action</li>

              </ul>
            </td>

            <td data-label="Associated SCIs (Service Catalog Items)" class="slds-cell-wrap" style="vertical-align:top;" headers="d181268e144 ">
              <ul>
                <li>For leave management: Submit Leave Request</li>

                <li>For expense management: Manage Expenses</li>

                <li>For direct deposit management: Change Direct Deposit Allocation</li>

                <li>For confidential HR case management: Report Compliant Issue</li>

              </ul>
              <p style="margin-bottom:0;"><strong>Note:</strong> SCI association is available for non-Get actions.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Model" class="slds-cell-wrap" style="vertical-align:top;" headers="d181268e128 ">Subagents and Actions in native or legacy Agent Builder</td>

            <td data-label="Setup Path" class="slds-cell-wrap" style="vertical-align:top;" headers="d181268e131 ">Requires configuration. Some subagents and actions require a custom Mule application for third-party system integration. See the Available Subagents (Topics) and Available Actions columns for details.</td>

            <td data-label="Available Subagents (Topics)" class="slds-cell-wrap" style="vertical-align:top;" headers="d181268e134 ">
              <p>Requires Mule App Integration:</p>
              <ul>
                <li>Employee Direct Deposit Management Subagent</li>

                <li>Employee Leave Management Subagent</li>

                <li>Employee Expense Management Subagent</li>

                <li>Employee Profile Management Subagent</li>

              </ul>
              <p>Standalone (No Mule App Required):</p>
              <ul>
                <li>Employee Enablement Program Subagent</li>

                <li>HR Service Confidential Case Management Subagent</li>

                <li>Manage Employee Resignation Subagent</li>

                <li>Employee Job Location Management Subagent</li>

                <li>Employee Workplace Accommodation Management Subagent</li>

              </ul>
            </td>

            <td data-label="Subagents Associated with Individual Agent Templates" class="slds-cell-wrap" style="vertical-align:top;" headers="d181268e137 ">
              <ul>
                <li>Direct Deposit Management Agent</li>

                <li>Employee Leave Agent</li>

                <li>Employee Expense Management Agent</li>

                <li>Employee Profile Management</li>

                <li>Employee Enablement Program Agent</li>

                <li>HR Service Agent (for Employee Resignation Management Subagent, Employee Job Location Management Subagent, Employee Workplace Accommodation Management Subagent)</li>

              </ul>
            </td>

            <td data-label="Available Actions" class="slds-cell-wrap" style="vertical-align:top;" headers="d181268e140 ">
              <p>Requires Mule App Integration:</p>
              <ul>
                <li>Get Direct Deposit Details Action</li>

                <li>Get Expense Items Action</li>

                <li>Get Leave Balance Action</li>

                <li>Get Past Expense Reports Action</li>

                <li>Submit Expense Report Action</li>

                <li>Apply For Leave Action</li>

                <li>Submit Direct Deposit Details Action</li>

                <li>Update Employee Profile Action</li>

                <li>Get Object Picklist Values Action</li>

              </ul>
              <p>Standalone (No Mule App Required):</p>
              <ul>
                <li>Get Enablement Program Action</li>

                <li>Get User Profile Details Action</li>

                <li>Create Confidential Complaint Action</li>

                <li>Submit Resignation Action</li>

                <li>Change Job Location Action</li>

                <li>Workplace Accommodation Action</li>

              </ul>
            </td>

            <td data-label="Associated SCIs (Service Catalog Items)" class="slds-cell-wrap" style="vertical-align:top;" headers="d181268e144 ">
              <ul>
                <li>For direct deposit management: Update Direct Deposit</li>

                <li>For leave management: Submit Leave Request</li>

                <li>For expense management: Manage Expenses</li>

                <li>For employee resignation: Submit Resignation</li>

                <li>For job location management: Change Job Location</li>

                <li>For workplace accommodation management: Workplace Accommodation</li>

                <li>For confidential HR case management: Report Compliant Issue</li>

              </ul>
              <p style="margin-bottom:0;"><strong>Note:</strong> SCI association is available for non-Get actions.</p>
            </td>

          </tr>
        </tbody>
      </table>

- **[HR Service Subagents](https://help.salesforce.com/s/articleView?id=service.es_agentforce_hr_service_agent_topics.htm&release=264.0.0&type=5)**  
    Get to know the subagents (previously referred to as topics) included in the HR Service Agent template. To get started, identify whether your implementation uses the MuleSoft for Flow: Integration connectors model or a custom integration.
- **[HR Service Actions](https://help.salesforce.com/s/articleView?id=service.es_agentforce_hr_service_agent_actions.htm&release=264.0.0&type=5)**  
    Get to know the actions included in the HR Service Agent template. To get started, identify whether your implementation uses the MuleSoft for Flow: Integration connectors model or a custom integration.