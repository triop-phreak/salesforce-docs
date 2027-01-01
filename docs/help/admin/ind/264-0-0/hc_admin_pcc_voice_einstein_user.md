---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 134b65315b2064e94148880c08f2527db74a56f67740034961ae7d68160fb20a
title: Set Up the Einstein User for the Health Cloud Contact Center Agent
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_pcc_voice_einstein_user.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_pcc_voice_einstein_user.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a9287744669495a597893df379b77328b07f0561e8860c34d88fb688433f81ab
description: To run the Health Contact Center Assistant agent in your org, set up a dedicated Einstein-type user. Create the user, license it for Health Contact Center, and assign the Voice, Health Cloud, and Agentforce permission sets that the agent's four subagents use to act on your org's records.
products:
  - Health
release: "264"
---
# Set Up the Einstein User for the Health Cloud Contact Center Agent

To run the Health Contact Center Assistant agent in your org, set up a dedicated Einstein-type user. Create the user, license it for Health Contact Center, and assign the Voice, Health Cloud, and Agentforce permission sets that the agent's four subagents use to act on your org's records.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Health Cloud</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d22095e74">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d22095e74 ">To create users:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d22095e74 ">Manage Internal Users</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d22095e74 ">To assign permission sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d22095e74 ">Assign Permission Sets</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d22095e74 ">To clone and edit permission sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d22095e74 ">Manage Profiles and Permission Sets</td>

          </tr>
        </tbody>
      </table>

The Health Contact Center Assistant agent and its four subagents run as a dedicated Einstein-type user. Configure that user completely before you build the agent template. The user requires the Health Contact Center Agent license and permission sets that cover Voice, Health Cloud, and Agentforce features so all four subagents work.

1. Create the Einstein user.
    1. From Setup, in the Quick Find box, enter Users, and then select **Users**.
    2. Click **New User**.
    3. Enter the user's first and last names, email address, and a unique username in the form of an email address.
        
        By default, the username matches the email address. Change the username if it isn't unique.
    4. For **User License**, select **Einstein Agent**.
    5. Select a profile.
    6. Save the user.
2. License the Einstein user for Health Contact Center.
    
    The Health Contact Center Agent license grants access to all four subagents used by the Health Contact Center Assistant template.
    
    1. From Setup, in the Quick Find box, enter Users, and then select **Users**.
    2. Click the Einstein user's name to open the user detail page.
    3. In the **Permission Set License Assignments** related list, click **Edit Assignments**.
    4. Select **Health Contact Center Agent**.
    5. Save your changes.
3. Assign the required permission sets to the Einstein user.
    
    The Einstein user runs the agent, so its permission sets mirror what a human rep receives, plus agent-builder and prompt-template access. To assign the three Agentforce Contact Center permission sets in one pass, use the **SERVICE - CCAAS PERMISSIONS** permission set group.
    
    1. From Setup, in the Quick Find box, enter Users, and then select **Users**.
    2. Click the Einstein user's name to open the user detail page.
    3. In the **Permission Set Assignments** related list, click **Edit Assignments**.
    4. Add these permission sets.
        
        - Voice: **Agentforce Contact Center Admin (Salesforce Voice)**, **Agentforce Contact Center Rep (Salesforce Voice)**, and **Agentforce Contact Center Supervisor (Salesforce Voice)**, or the **SERVICE - CCAAS PERMISSIONS** permission set group
        - Agent builder: **Agent Platform Builder**
        - Prompt templates: **Prompt Template User Access**
        - Health Cloud: **Health Cloud Foundation**, **Contact Center for Health Cloud**, **Health Cloud Platform**, and **Health Cloud AI Assistive Agent**
        - Agentforce: **Agentforce Service Agent Platform**, **Agentforce Platform**, **Agentforce for Health Cloud**, and any other Agentforce-related permission sets available in your org
    5. Save your changes.
4. Clone the Industries Service Excellence permission set and grant broad object access to the Einstein user.
    
    Industries Service Excellence is the baseline permission set for reps in a service context. For the Einstein user, clone it and grant additional object permissions so the agent can act on the full set of records the Health Contact Center Assistant handles.
    
    1. From Setup, in the Quick Find box, enter Permission Sets, and then select **Permission Sets**.
    2. Click **Industries Service Excellence**.
    3. Click **Clone**. Name the clone something distinct, such as Industries Service Excellence - HCC Full Access.
    4. Open the cloned permission set. For each object that the Health Contact Center Assistant acts on, open **Object Settings** and turn on **Read**, **Create**, **Edit**, and **View All Fields**.
    5. Save the cloned permission set.
    6. On the cloned permission set, click **Manage Assignments**, then **Add Assignment**, and assign it to the Einstein user.