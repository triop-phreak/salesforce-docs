---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 00c51ef45f740e688f8d6b504e8103620ca9b8dab4bc2eab6cefc2834c95767b
title: Create an HR Service Agent from Template
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/es_create_an_hr_service_agent_from_template.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.es_create_an_hr_service_agent_from_template.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 975b3b0bc1abdb36e9e1df914106ed6b2f3f8aa236af33a350c31678e6a025c4
description: An HR Service agent intelligently supports your employees by handling their service requests and escalating to reps when necessary. Use the HR Service Agent template to create an agent designed to resolve common employee support cases and requests. This template is available with Agentforce Employee Agent (AEA).
products:
  - Service Cloud
release: "264"
---
# Create an HR Service Agent from Template

An HR Service agent intelligently supports your employees by handling their service requests and escalating to reps when necessary. Use the HR Service Agent template to create an agent designed to resolve common employee support cases and requests. This template is available with Agentforce Employee Agent (AEA).

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d110907e59">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d110907e59 ">To build and manage HR service agents:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d110907e59 ">
              <p>Manage Agentforce Service Agents AND Manage AI Agents</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Customize Application</p>
            </td>

          </tr>
        </tbody>
      </table>

Before you begin, [set up Einstein Generative AI](https://help.salesforce.com/s/articleView?id=ai.generative_ai_enable.htm&language=en_US), [enable Agentforce](https://help.salesforce.com/s/articleView?id=ai.agent_setup_enable.htm&language=en_US), and [set up Einstein Trust Layer](https://help.salesforce.com/s/articleView?id=ai.generative_ai_trust_setup.htm&language=en_US).

1. In Setup, find and select **Agentforce Agents**.
2. Click **New Agent**.
3. Select **Create from a Template**. Select an agent template to create the agent, and then click **Next**.
    
    Here are the available agent templates for HR Service:
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:33.33333333333333%">
              <col style="width:66.66666666666666%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d110907e151">Template</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d110907e154">Description</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Template" class="slds-cell-wrap" style="vertical-align:top;" headers="d110907e151 ">HR Service Agent</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d110907e154 ">Resolves employee inquiries and requests and provides accurate and natural
                  responses, based on trusted data.</td>

              </tr>
              <tr class="">
                <td data-label="Template" class="slds-cell-wrap" style="vertical-align:top;" headers="d110907e151 ">Direct Deposit Management</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d110907e154 ">
                  <p>Allows employees to instantly view and update their direct deposit details,
                    such as: </p>
                  <ul>
                    <li>Payment elections</li>

                    <li>Payment allocations</li>

                    <li>International currency preferences across different countries</li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Template" class="slds-cell-wrap" style="vertical-align:top;" headers="d110907e151 ">Onboarding Wizards</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d110907e154 ">Helps users access onboarding process information by viewing available
                  onboarding wizards and programs in HiBob.</td>

              </tr>
              <tr class="">
                <td data-label="Template" class="slds-cell-wrap" style="vertical-align:top;" headers="d110907e151 ">Employee Compensation</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d110907e154 ">
                  <p>Manages all compensation-related operations, such as: </p>
                  <ul>
                    <li>Viewing salary and total rewards breakdowns</li>

                    <li>Bonus payout inquiries</li>

                    <li>Pay-band and grade transparency</li>

                    <li>Secure comp review confirmation for managers</li>

                    <li>Equity and stock vesting status</li>

                    <li>Compensation policy FAQs</li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Template" class="slds-cell-wrap" style="vertical-align:top;" headers="d110907e151 ">Leave Management</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d110907e154 ">
                  <p>Manages employee leave inquiries and requests, such as: </p>
                  <ul>
                    <li>Checking leave balances</li>

                    <li>Viewing time-off policies</li>

                    <li>Submitting new leave requests</li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Template" class="slds-cell-wrap" style="vertical-align:top;" headers="d110907e151 ">Employee Expenses</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d110907e154 ">
                  <p>Manages all expense-related operations and helps employees: </p>
                  <ul>
                    <li>Query expense policies</li>

                    <li>View expense statuses</li>

                    <li>Create and submit expense reports</li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Template" class="slds-cell-wrap" style="vertical-align:top;" headers="d110907e151 ">Employee Profile Management</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d110907e154 ">
                  <p>Retrieves and updates employee profile details, such as: </p>
                  <ul>
                    <li>Contact info</li>

                    <li>Address</li>

                    <li>Emergency contact</li>

                    <li>Manager details</li>

                    <li>Job information</li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Template" class="slds-cell-wrap" style="vertical-align:top;" headers="d110907e151 ">Employee Payroll Management</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d110907e154 ">
                  <p>Manages all payroll-related operations, such as: </p>
                  <ul>
                    <li>Viewing payslips and tax documents</li>

                    <li>Explaining pay variances</li>

                    <li>Reporting payroll discrepancies</li>

                    <li>Verifying pay adjustments or bonuses</li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Template" class="slds-cell-wrap" style="vertical-align:top;" headers="d110907e151 ">Employee Task Management</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d110907e154 ">
                  <p>Manages all task-related operations, such as: </p>
                  <ul>
                    <li>Viewing open tasks</li>

                    <li>Marking tasks as complete</li>

                    <li>Viewing onboarding wizard summaries</li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Template" class="slds-cell-wrap" style="vertical-align:top;" headers="d110907e151 ">Employee Enablement Program</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d110907e154 ">Lets employees view and track enablement programs for themselves and their
                  reportees.</td>

              </tr>
              <tr class="">
                <td data-label="Template" class="slds-cell-wrap" style="vertical-align:top;" headers="d110907e151 ">Goal Management</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d110907e154 ">Manages employee performance goals within BambooHR with an autonomous AI
                  agent.</td>

              </tr>
              <tr class="">
                <td data-label="Template" class="slds-cell-wrap" style="vertical-align:top;" headers="d110907e151 ">Time, Attendance &amp; Scheduling</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d110907e154 ">Retrieves shift schedules, clock-ins, and timecard logs.</td>

              </tr>
            </tbody>
          </table>
4. Review the topics that come with your template. You can customize these topics and actions later, but if any of them don’t apply to your use cases, remove them. Then click **Next**.
5. ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/images/icon_note.png)
    
    Note
    
    Multilingual support for the Get Leave Balance Action, Apply For Leave Action, Update Employee Profile Action, Get Enablement Program Action, Get Expense Items Action, Get Past Expense Reports Action, Submit Expense Report Action, and Create Confidential Complaint Action is generally available for HR Service Agent actions. For the remaining HR Service Agent actions, multilingual support is a pilot or beta service that is subject to the Beta Services Terms at [Agreements -](https://www.salesforce.com/company/legal/agreements/) [Salesforce.com](http://Salesforce.com) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/?_ga=2.247987783.1372150065.1709219475-629000709.1639001992). Use of this pilot or beta service is at the Customer's sole discretion.
    
    Define your agent's settings, such as [system messages](https://help.salesforce.com/s/articleView?id=ai.copilot_setup_system_messages.htm&language=en_US) and [language settings](https://help.salesforce.com/s/articleView?id=ai.copilot_setup_tone.htm&language=en_US).
    
    These settings determine how agents behave and present themselves in conversations.
6. Select a data source to ground your agent responses with the Answer Questions with Knowledge action, and then click **Create**.
    
    If you don't want to use any of the available data sources, you can create a library to limit the HR service agent to specific articles or uploaded fields. See [Assign a Data Library to Your Agent](https://help.salesforce.com/s/articleView?id=ai.agent_setup_data_sources.htm&language=en_US).
7. [Configure your agent with topics, actions, and other agent assets](https://help.salesforce.com/s/articleView?id=ai.agent_parent_configure.htm&language=en_US).
    
    Update the named credential when configuring these actions: Get Leave Balance, Submit Leave Request, Update Employee Profile, Get Direct Deposit Details, and Submit Direct Deposit Details.
8. Test your agent in Agentforce Builder to confirm that your agent performs as expected and [meets your security standards](https://help.salesforce.com/s/articleView?id=ai.service_agent_secure_actions.htm&language=en_US).
    
    The HR service agent operates in the same Agent User context in Agentforce Builder as it does when deployed in messaging channels. So, design-time testing reflects how your HR service agent behaves when deployed.
9. [Activate your agent](https://help.salesforce.com/s/articleView?id=ai.copilot_setup_activate_deactivate.htm&language=en_US).