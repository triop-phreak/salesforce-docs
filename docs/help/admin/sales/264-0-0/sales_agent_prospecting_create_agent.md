---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 72632ef8ee7805fbdc846d29843b85f033c49bac34b3596bc3afe994c54a89f7
title: Build and Manage Prospecting Agents
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/sales_agent_prospecting_create_agent.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.sales_agent_prospecting_create_agent.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3b7a7c113d0012e810bd3dd5a47a139a483cfa768118c62e38c3c7120dadea9d
description: Create and configure a prospecting agent that generates prospects automatically and gives your team a prioritized list of accounts and contacts to target.
products:
  - Sales Cloud
  - Agentforce
release: "264"
---
# Build and Manage Prospecting Agents

Create and configure a prospecting agent that generates prospects automatically and gives your team a prioritized list of accounts and contacts to target.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with the Agentforce for Sales or Agentforce for an Industry add-on, or in Agentforce 1 Sales and Industry Editions where included. Requires each user to have the Agentforce for Sales or Agentforce for an Industry add-on to access actions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d8084e74">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d8084e74 ">To set up Agentforce Prospecting:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d8084e74 ">
              <p>View Setup</p>
              <p>AND</p>
              <p>Modify All Data</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Customize
                Application</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d8084e74 ">To create and configure prospecting agents:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d8084e74 ">Sales Agentic Prospecting Manager</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d8084e74 ">To use ZoomInfo data:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d8084e74 ">ZoomInfo Prospecting Access</td>

          </tr>
        </tbody>
      </table>

Before you begin, [Turn On Agentforce Prospecting](https://help.salesforce.com/s/articleView?id=sales.sales_agents_prospecting_setup.htm&release=264.0.0&type=5 "Agentforce Prospecting automates prospect research and generates a prioritized list of prospects so sales reps can focus on growing relationships and closing deals.").

Complete these tasks to configure a prospecting agent from initial creation through preview and activation.

## Go to Agent Builder

Create a prospecting agent in the guided setup experience.

1. From Salesforce Go, open Agentforce for Sales.
2. In the Prospecting section, click **Go** in the **Build and Manage Agent** step.
3. Click **Build a New Agent**.
4. Select **Prospecting** for the agent template, and then click **Continue**.
5. Enter an internal name for your agent.
6. Select the agent's language, and then click **Save and Continue**.

## Add Sources to the Agent

Add account reports for the agent to research and find prospects.

1. On the **Add Sources** page, click **Add**.
2. Search for and select the report you want to add.
3. Click **Save and Continue**.
    
    Add up to 20 reports for the agent to reference. Include an account name field in each report, and remove grouped columns. The agent works through the accounts in the order that they appear in each report.

## Configure Tools for Prospecting

Connect data sources and integrations that the agent uses during account and prospect research.

1. (Optional) Integrate with ZoomInfo.
    
    1. Click **Setup** or **Connect Now**.
    2. Enter your login information and click **Log In**.
    3. Assign the **ZoomInfo Prospecting Access** user permission to users who build and manage prospecting agents and need to connect to ZoomInfo.
    
    The agent uses ZoomInfo credits as described in the [ZoomInfo credit usage policy](https://help.zoominfo.com/s/article/Overview-of-Credits).
2. Integrate past conversations.
    1. This is auto-enabled after you configure [Einstein Conversation Insights](https://help.salesforce.com/s/articleView?id=sales.ci_setup_enable.htm&language=en_US) and [Einstein Activity Capture](https://help.salesforce.com/s/articleView?id=sales.aac_setup_parent.htm&language=en_US).
3. Look up CRM data.
    
    The agent accesses CRM account data from your connected reports by default.
4. Click **Save and Continue**.

## Define Account Research Criteria

Provide the agent with required and optional account criteria to reference when qualifying accounts. An account qualifies if it meets all the required criteria you establish.

1. Review and update the default text in the **Required Criteria** section. These are mandatory qualities an account must meet before the agent generates prospects for that account.
2. Review and update the default text in the **Optional Criteria** section. These are qualities you want to see in an account but that aren't mandatory.
3. Click **Save**.
4. Preview your account research output by selecting an account and clicking **Preview**.
5. Review results, adjust the criteria as needed, and click **Continue**.

## Define Prospect Criteria

Describe what makes a prospect ideal, acceptable, or poor for your business. The agent uses this information to qualify prospects.

1. Review and update the description for ideal prospects.
2. Review and update the description for acceptable prospects.
3. Review and update the description for poor prospects.
4. Click **Save**.
5. Preview ranking output for a selected account, adjust your descriptions as needed, and click **Continue**.

## Configure More Prospecting Settings

Set optional advanced settings to control how your agent operates.

1. On the **Assign Prospects** page, click **Advanced Prospecting Settings**.
2. In **Route Prospects from Additional Account Owners**, search for and select additional users whose accounts the agent researches. These are users without access to the prospecting agent who own accounts that you want the agent to research. The agent assigns prospects from these accounts in round-robin order to the recipients that you select later.
3. To research every account in the source reports on each run, turn on **Research All Accounts on Every Run**. When it's on, this setting overrides **Limit Repeated Prospecting**.
4. Turn on **Limit Repeated Prospecting** to reduce duplicate prospects. Then enter the number of months to pause research on a company and the number of prospects to find before pausing.
5. Select the type of record the agent creates for new prospects it finds outside your CRM. By default, the agent creates contacts.
6. Click **Save**.

## Configure Prospect Assignment Settings

Define how the agent distributes prospects and assigns their ownership.

On the **Assign Prospects** page, the settings that appear depend on how you distribute prospects. If you distribute prospects equally among sales reps, you also configure routing and ownership. If you distribute all prospects to one sales rep, you select that rep and continue to the next page.

1. Select whether to distribute prospects equally among sales reps or to one sales rep.
2. Enter the maximum number of open prospects per sales rep.
    
    We recommend starting with a lower volume of open prospects per sales rep, between 10 and 200.
3. Select how often the agent runs, including the day and time.
4. Complete the distribution settings for the option that you selected. <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <thead class="slds-text-title_caps ">
              <tr><th style="vertical-align:bottom;text-align:left;" id="d8084e597-option">Distribution Option</th>

              <th style="vertical-align:bottom;text-align:left;" id="d8084e597-desc">What to Do</th>
            </tr></thead>
            <tbody><tr class="">
              <th style="vertical-align:top;" headers="d8084e597-option" id="d8084e610">Distribute all prospects to one sales rep</th>

              <td style="vertical-align:top;" headers="d8084e597-desc d8084e610">
                <p>Search for and select a sales rep, and then click <strong class="uicontrol">Confirm</strong>.</p>
              </td>

            </tr>
            <tr class="">
              <th style="vertical-align:top;" headers="d8084e597-option" id="d8084e625">Distribute equally among sales reps</th>

              <td style="vertical-align:top;" headers="d8084e597-desc d8084e625">
                <ol>
                  <li>Click <strong class="uicontrol">Confirm</strong>.</li>

                  <li>In <strong class="uicontrol">Manage Routing</strong>, click <strong class="uicontrol">Use the same routing rules
                      for all sources</strong>.</li>

                  <li>Select the scope of accounts for the agent to research. <ul>
                      <li><strong class="uicontrol">Prospecting Users' Accounts</strong>: The agent researches accounts
                        owned by prospecting users only and assigns prospects to the account owner. If you
                        selected more account owners in <strong class="uicontrol">Advanced Prospecting Settings</strong>, in
                        the optional <strong class="uicontrol">Route Prospects from Additional Accounts</strong> section,
                        search for and select users in <strong class="uicontrol">Select Recipients</strong>.</li>

                      <li><strong class="uicontrol">All Accounts</strong>: The agent researches all accounts regardless of
                        ownership and assigns prospects to the users that you select. Search for and select the
                        users the agent assigns prospects to via round-robin.</li>

                    </ul>

                  </li>

                  <li>Click <strong class="uicontrol">Confirm</strong>.</li>

                </ol>
              </td>

            </tr>
          </tbody></table>
5. (Optional) Click **Enable Automatic Handoff** to hand off approved prospects to an Engagement Agent, select the agent to hand off to, and then click **Confirm**.
6. Click **Save and Continue**.

## Review Your Configurations

Confirm that all configuration sections are complete before activating.

1. In the **Review Settings** tab, verify your agent configuration.
2. Confirm that you tested all applicable sections.

## Preview Your Agent

Run a final preview with a target account, then activate the agent.

1. Click the **Preview Agent** tab.
2. Search for and select an account that you expect to qualify and whose contacts are familiar to your team.
3. Click **Preview**.
4. Review the response, update your configuration if needed, and then click **Activate**.