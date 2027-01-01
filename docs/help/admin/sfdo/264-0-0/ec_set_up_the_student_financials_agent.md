---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2c72119c91d9c27db8cd705fd10025af265f52ff043c6d1cae73edf8538a0ea7
title: Set Up the Student Financials Agent
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_set_up_the_student_financials_agent.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_set_up_the_student_financials_agent.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 18a740ae5eeff2a1a6320c7c44fae0e8f292a81549a97b05dda3500e4a58accc
description: Configure the Student Financials Agent to answer student questions about fees.
products:
  - Education
release: "264"
---
# Set Up the Student Financials Agent

Configure the Student Financials Agent to answer student questions about fees.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Education Cloud, Revenue Cloud Advanced, and Revenue Cloud Billing licenses, and the applicable Agentforce add-on license. For more support, contact your Salesforce account executive.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d103606e74">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d103606e74 ">To set up and create an AI agent for Education Cloud:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d103606e74 ">
              <p>Education Cloud Full Access</p>
              <p>AND</p>
              <p>Manage Agentforce Service Agents</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Manage AI Agents</p>
            </td>

          </tr>
        </tbody>
      </table>

1. [Set up Agentforce for Education Cloud](https://help.salesforce.com/s/articleView?id=sfdo.ec_set_up_agentforce_for_education_cloud.htm&language=en_US).
2. Assign these permission sets to the student user:
    
    - Education Cloud for Experience Cloud Access
    - Einstein for Education Cloud Access
    - Prompt Template User
    - Run Flows
    - Salesforce Pricing Runtime User
    - Education Cloud Student Financials for Experience Cloud Access
    - Education Cloud Advanced Academic Operations for Experience Cloud Access
    - Billing Einstein Experience Cloud User
    - Billing Experience Cloud User
3. Make sure that these object permissions are set in the Education Cloud for Experience Cloud Access permission set.
    
    - Academic Term: Read
    - Academic Session: Read
    - Academic Year: Read
    - Academic Term Enrollment: Read
    - Account: Read
4. Make sure that these object permissions are set in the Education Cloud Student Financials for Experience Cloud Access permission set.
    
    - Order: Read
    - Order Product: Read
    - Academic Order: Read
5. In the Education Cloud Student Financials for Experience Cloud Access permission set, set the field-level security for the Order Details Identifier field on the Academic Order object to Visible.
    1. From Setup, in the Quick Find box, enter Permission Sets, and then select **Permission Sets**.
    2. Click **Education Cloud Student Financials for Experience Cloud Access**.
    3. Click **Object Settings**, and then click **Academic Order**.
    4. Click **Edit**, select **Read Access** for **Order Details Identifier**, and then save your changes.
6. Update the sharing settings on objects required for the Student Financials Agent.
    1. From Setup, in the Quick Find box, enter Sharing Settings, and then select **Sharing Settings**.
    2. Under Default Sharing Settings, click **Edit**.
    3. Modify the default internal and external access for these objects.
        
          
        | Object | Default Internal Access | Default External Access |
        | --- | --- | --- |
        | Order | Controlled by Parent | Controlled by Parent |
        | Academic Year | Public Read/Write | Public Read |
        | Academic Term | Public Read/Write | Public Read |
        | Academic Session | Public Read/Write | Public Read |
        | Product | Public Read/Write | Public Read |
    4. Save your changes.
7. Create a sharing set for students to access their Account and Academic Term Enrollment records. See [Create a Sharing Set for Experience Cloud Site Users](https://help.salesforce.com/s/articleView?id=platform.networks_setting_light_users.htm&language=en_US).
8. Provide staff users the permissions to run flows.
    1. From Setup, in the Quick Find box, enter Permission Sets, and then select **Permission Sets**.
    2. Click **Clone** next to **Education Cloud Full Access**.
    3. Enter a label and an API name for the permission set, and then save your changes.
    4. Click the new permission set, and then click **App Permissions**.
    5. Click **Edit**, select **Run Flows**, and then save your changes.
    6. Assign the new permission set to your staff users. See [Manage Permission Set Assignments](https://help.salesforce.com/s/articleView?id=platform.perm_sets_manage_assignments.htm&language=en_US).
9. Configure the EDU Student Financials: Get Fee Details for Academic Order flow and its related features to meet your needs.
10. Turn on the Student Financials Agent.
    1. From Setup, in the Quick Find box, find and select **Set Up Education Cloud**.
    2. Turn on **Set Up Student Financial Account Management**.
    3. Expand **Set Up Agentforce for Education Cloud**.
    4. Turn on **Student Financial Account Management Agent**.
11. [Create a Student Financial Agent](https://help.salesforce.com/s/articleView?id=ai.agent_employee_agent_setup.htm&language=en_US) from an Agentforce Employee Agent template.
12. Configure the Student Financials Agent.
    1. From Setup, in the Quick Find box, find and select **Agentforce Agents**.
    2. Launch Student Financial Agent in Agentforce Builder.
    3. From the sidebar, select **Subagents**.
    4. On the Subagents panel, click **New**, and then select **Add from Asset Library**.
    5. Select these subagents and then click **Finish**.
        
        - Student Account Management
        - Student Fee Management
        - Student Billing Inquiries
    6. Use the tabs to access additional configuration options.
    7. Save and activate the agent.
13. Add your agent to your Experience Cloud site portal.
    1. For authenticated users, see [Connect an Employee Agent to Employee Channels](https://help.salesforce.com/s/articleView?id=ai.agent_deploy_emp.htm&language=en_US).
    2. For unauthenticated users, see [Connect a Service Agent to Messaging](https://help.salesforce.com/s/articleView?id=ai.service_agent_messaging.htm&language=en_US).