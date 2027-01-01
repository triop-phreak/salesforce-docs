---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 15d916c50be7c2db58e1de6803efc34488e6ac881041ab4e67f086e67e7cfe2e
title: Set Up the Applicant and Grantee Support Agent
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/grmk_set_up_grantseeker_agent.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.grmk_set_up_grantseeker_agent.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 86b3577cec15386157104a1d1356f00c78efe989fd4d3a9c08bf32d599af9fae
description: Create your own Applicant and Grantee Support Agent from the template and configure the agent user's permissions.
products:
  - Nonprofit
  - Public Sector
release: "264"
---
# Set Up the Applicant and Grantee Support Agent

Create your own Applicant and Grantee Support Agent from the template and configure the agent user's permissions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Nonprofit Cloud for Grantmaking and Public Sector Solutions. <a href="https://help.salesforce.com/s/articleView?id=ind.grmk_grantmaking_permission_sets.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Grantmaking. Then learn about how your product handles permissions and how to assign them.">View edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d12868e67">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d12868e67 ">To create and configure an Agentforce agent:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d12868e67 ">Manage Bots system permission</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d12868e67 ">To assign permission sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d12868e67 ">Assign Permission Sets system permission</td>

          </tr>
        </tbody>
      </table>

Before setting up the Applicant and Grantee Support Agent, make sure that you’ve provisioned the required licenses and enabled the required org settings. See [Applicant and Grantee Support Agent Requirements](https://help.salesforce.com/s/articleView?id=ind.grmk_grantseeker_agent_requirements.htm&release=264.0.0&type=5 "Review the licenses, permission sets, and org settings required before you set up the Applicant and Grantee Support Agent.").

1. Create the agent from the Applicant and Grantee Support Agent template.
    1. From the App Launcher, enter Agentforce in the search box, then select **Agentforce Studio**.
    2. Click **New Agent**.
    3. Select the **Applicant and Grantee Support** template.
    4. Enter a name for the agent, for example Grant Support Agent.
    5. Select **New User** to create a dedicated agent user, then click **Let's Go**.
2. Verify that the agent is responding.
    1. In Agent Builder, click **Preview**.
    2. Send a greeting in the preview chat window and confirm that the agent responds.
        
        This quick test verifies that Agentforce services are working before you continue with content setup.
3. Clone the agent user permission set for external Community users.
    
    This step creates the clone for external Community users who access the agent through the Experience Cloud site as grant applicants.
    
    1. From Setup, enter Permission Sets in the Quick Find box, then select **Permission Sets**.
    2. Find and open **Agentforce for Public Sector for AI Agents**.
    3. Click **Clone**, enter a name for the cloned permission set (for example, Agentforce for Public Sector for AI Agents - External Community), and click **Save**.
    4. Open the cloned permission set and click **System Permissions**.
    5. Click **Edit**, turn on **Use Applicant and Grantee Support Agent as a Community User**, and click **Save**.
4. Assign the cloned permission set to the agent user.
    1. From Setup, enter Users in the Quick Find box, then select **Users**.
    2. Open the agent user created in step 1.
    3. In the Permission Set Assignments section, click **Edit Assignments**.
    4. Add the cloned permission set and click **Save**.
5. Update the Answer Question from Document Template LLM model.
    1. From App Launcher, search for and select **Agentforce Studio**.
    2. Click **Prompt Templates**.
    3. Open the **Answer Question from Document** template.
    4. To edit the template, click **Save As**.
    5. In Model Properties, set Model Type to **Standard** and then select a type.
        
        The agent works with any model. As of Winter ‘27, the Anthropic Claude Sonnet 4.6 on Amazon model achieved the most accurate results in initial testing. Test the various models to see which produces the most accurate results for your agent.
    6. Save your changes and activate the new prompt template.
6. Override your grant support agent to use the LLM model you set in the **Answer Questions from Document** prompt template.
    1. From Setup, search for and select **Agentforce Studio**.
    2. To open Agentforce Builder, select your grant support agent.
    3. Click **Create New Version**.
    4. Select the **Grantseeker Assistance** subagent.
    5. Click the plus icon and then select **Model Override.**
    6. Click **Choose subagent model** and then select a type.
        
        The agent works with any model. As of Winter ‘27, the Anthropic Claude Sonnet 4.6 on Amazon model achieved the most accurate results in initial testing. Test the various models to see which produces the most accurate results for your agent.
    7. Save your changes and then commit the new version of your support agent.

Now, set up the content sources the agent uses to answer questions. See [Set Up Content for the Applicant and Grantee Support Agent](https://help.salesforce.com/s/articleView?id=ind.grmk_set_up_content_grantseeker_agent.htm&release=264.0.0&type=5 "Add the content sources that the Applicant and Grantee Support Agent uses when answering grantseeker questions.").