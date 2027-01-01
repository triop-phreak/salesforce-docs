---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 49b4996bb8c09bbddca6ba762b168cc186546412bb61aaec826cb24663739731
title: Set Up the Recruiter Agent
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_set_up_the_recruiter_agent.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_set_up_the_recruiter_agent.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c7a6aebcda75e0859a9dca51390435de1ae60018b63588e3a19a999eda15b6ab
description: Create an agent with the Agentforce Employee Agent template. If you want to identify potential candidates for a job opening from the pool of past applicants, add the Candidate Sourcing subagent to it. Add the Skill-Based Candidate Sourcing subagent to the agent to identify potential candidates based on their skillset. Create and assign a permission set to give recruiters access to the agent.
products:
  - Public Sector
release: "264"
---
# Set Up the Recruiter Agent

Create an agent with the Agentforce Employee Agent template. If you want to identify potential candidates for a job opening from the pool of past applicants, add the Candidate Sourcing subagent to it. Add the Skill-Based Candidate Sourcing subagent to the agent to identify potential candidates based on their skillset. Create and assign a permission set to give recruiters access to the agent.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

## Create the Recruiter Agent

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d47675e81">User Permissions Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d47675e81 ">To build an Employee agent:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d47675e81 ">
                <p>Manage AI Agents and Manage Agentforce Employee Agents</p>
                <p>OR</p>
                <p style="margin-bottom:0;">Customize Application</p>
              </td>

            </tr>
          </tbody>
        </table>

1. From Setup, in the Quick Find box, enter Agent, and select **Agentforce Agents**.
2. Click **New Agent**.
3. Select the **Agentforce Employee Agent** template, and then click **Next**.
4. Click **Added** to remove the General FAQ subagent that’s included by default, and then click **Next**.
5. Enter a name, such as Recruiter Agent.
6. Enter an API name, such as RecruiterAgent.
7. Enter a description and a role.
8. For Company, enter information about your agency, and then click **Next**.
9. Skip the data source select, and click **Create**. The agent is created. It then opens in Agent Builder.
10. Add the relevant subagent.
    1. Click **New**, and select **Add from Asset Library**.
    2. Search for and select the Candidate Sourcing or Skill-Based Candidate Sourcing subagent, and then click **Finish**.
11. In Agentforce Builder, use the Conversation Preview area to test your agent with some utterances.
12. Activate the agent.

## Create and Assign a Recruiter Agent Permission Set

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d47675e267">User Permissions Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d47675e267 ">To create permission sets:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d47675e267 ">Manage Profiles and Permission Sets</td>

            </tr>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d47675e267 ">To assign permission sets:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d47675e267 ">Assign Permission Sets</td>

            </tr>
          </tbody>
        </table>

1. From Setup, in the Quick Find box, enter Permission, and then select **Permission Sets**.
2. Click **New**.
3. Enter a label, such as Recruiter Agent Access.
4. Press Tab to automatically fill in an API name based on the label.
5. Save the permission set.
6. On the page for your new permission set, click **Agent Access**.
7. Click **Edit**.
8. Select **Recruiter Agent** that you want users to have access to and add it to Enabled Agents.
9. Save your changes.
10. Go to the permission set page, and click **Manage Assignments**.
11. Click **Add Assignments**.
12. Select the users ‌you want to give access to and click **Assign**.

When you activate your agent, it’s available in the Agentforce panel in Lightning Experience and in the Salesforce mobile app for all users that you grant access to. If a user has access to more than one agent in the Agentforce panel, the user can select which agent to interact with from a dropdown menu.