---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d2cc4f3a5a1bb2820399c57a54a862f7f9e4ba5a81d3ede5dce46fb8f4079ea8
title: Set Up the Student Goals Agent for Students
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_set_up_the_student_goals_agent_for_students.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_set_up_the_student_goals_agent_for_students.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e272ea4945475c857f5da4dd879b715679b74dbcd978fa82541ac48e058f5a0e
description: Configure the autonomous Student Goals Agent for students to define and achieve life goals. The AI-powered guidance is based on the student's profile, preferences, and assessment insights within the Experience Cloud site. Students can find information about campus resources, such as services, activities, clubs, programs, courses, or action plans.
products:
  - Education
release: "264"
---
# Set Up the Student Goals Agent for Students

Configure the autonomous Student Goals Agent for students to define and achieve life goals. The AI-powered guidance is based on the student's profile, preferences, and assessment insights within the Experience Cloud site. Students can find information about campus resources, such as services, activities, clubs, programs, courses, or action plans.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Education Cloud, Einstein for Education Cloud, and Flex Credits Metering add-on licenses.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d110386e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d110386e72 ">To set up and create an AI agent for Education Cloud:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d110386e72 ">Education Cloud Full Access</td>

          </tr>
        </tbody>
      </table>

1. [Set up Agentforce for Education Cloud](https://help.salesforce.com/s/articleView?id=sfdo.ec_set_up_agentforce_for_education_cloud.htm&release=264.0.0&type=5 "Enable Agentforce in Education Cloud to create AI-powered virtual agents to help students, parents, and staff get the information they need, when they need it. Einstein Generative AI for Education Cloud powers the virtual agents that can answer questions about admissions, enrollment, financial aid, and other relevant areas.").
2. Assign these permission sets to the student user:
    - Education Cloud for Experience Cloud Access
    - Einstein for Education Cloud Access
    - Prompt Template User
    - Data Cloud User
3. Set these object permissions in your Education Cloud for Experience Cloud Access permission set.
    - Involvement Group Members: Read
    - Person Competencies: Read
    - Person Traits: Read
    - Person Affinities: Read
    - Contact Profile: Read
    - Academic Term Enrollment: Read
    - Learner Program: Read
    - Goal Assignment: Create
    - Account: Read
    - Omni Process: Read
    - Assessment: Read
    - Assessment Question Response: Read
4. Share these object records by using sharing sets or org-wide sharing. See [Create a Sharing Set for Experience Cloud Site Users](https://help.salesforce.com/s/articleView?id=platform.networks_setting_light_users.htm&language=en_US).
5. In App Permissions for your Education Cloud for Experience Cloud Access permission set, turn on Run Flows.
6. The EDU Cloud: Get Learner Details flow supports involvement groups, Discovery Framework-based assessments, learner programs, and student details (affinities, competencies, and traits). Configure the flow and its related features to meet your needs. See [Collect Data to Ground Agent Recommendations for Student Goals](https://help.salesforce.com/s/articleView?id=sfdo.ec_ground_agent_recommendations_for_student_goals.htm&release=264.0.0&type=5 "Collect student data using the EDU Cloud: Get Learner Details flow to ground agent recommendations, ensuring they are personalized and context-aware. More available information generally improves agent performance.").
7. Turn on student goals.
    1. From Setup, in the Quick Find box, find and select **Setup Education Cloud**.
    2. Turn on Set Up Student Goals.
8. Turn on the Student Goals Agent.
    1. From Setup, in the Quick Find box, find and select **Set Up Education Cloud**.
    2. Expand Set Up Agentforce for Education Cloud.
    3. Turn on **Student Goals Agent**.
9. If not done, create data to ground the agent's responses.
    1. [Turn on Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_setup_provision.htm&language=en_US).
    2. Create a Data 360 data model object (DMO) as the data source for the Find Campus Resources agent action.
        
        [Create a custom DMO](https://help.salesforce.com/s/articleView?id=data.c360_a_create_custom_data_model_object.htm&language=en_US) with these values:
        
        <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
                <colgroup>
                  <col style="width:50%">
                  <col style="width:50%">
                </colgroup>
                <thead class="slds-text-title_caps ">
                  <tr class="">
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d110386e311">Field</th>
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d110386e314">Value</th>
                  </tr>
                </thead>
                <tbody>
                  <tr class="">
                    <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d110386e311 ">Object Label</td>

                    <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d110386e314 ">Search Resource</td>

                  </tr>
                  <tr class="">
                    <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d110386e311 ">Object Category</td>

                    <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d110386e314 ">
                      <p style="margin-bottom:0;">Other</p>
                    </td>

                  </tr>
                </tbody>
              </table>
        
        Add fields with these values:
        
         
        | Field | Value |
        | --- | --- |
        | Search Resource ID | Text |
        | Name | Text |
        | Description | Text |
        | Additional Details | Text |
        | Usage Type | Text |
        
        Turn on Primary Key for Search Resource ID.
        
        Save your changes.
    3. [Create data streams](https://help.salesforce.com/s/articleView?id=data.c360_a_create_crm_data_stream.htm&language=en_US) from these objects and map them to the Search Resource object: Program, Involvement Group, Learning Course, Action Plan Template, and Care Plan Template.
        
        If needed, you can map data streams from other Salesforce and external objects.
    4. [Create a hybrid search index](https://help.salesforce.com/s/articleView?id=data.c360_a_search_index_easy_setup_search_index.htm&language=en_US) for the Search Resource object.
        
        A default retriever is created and can be viewed in AI Models, formerly Einstein Studio.
    5. Configure the Get Campus Resources prompt template with the retriever.
        
        In Setup, find and select **Prompt Builder**.
        
        Under Prompt Templates, click **Get Campus Resources**.
        
        Click **Save As**, and then click **Save as a New Version**.
        
        Scroll to the end of the prompt, find \*\*Campus Resources\*\*, and delete the placeholder text for the retriever.
        
        Click **Insert Resource**, select **Einstein Search**, and then select the retriever created in the previous step.
        
        To view the retriever's template settings, click the retriever inserted in the prompt.
        
        For Search Text, enter Input:Query.
        
        Select the output fields. For example, select search record ID, source record id, chunk, and data source.
        
        Enter the number of results. For example, enter 15.
        
        Provide any other relevant details.
        
        Save and activate the prompt template.
10. Create an autonomous Student Goals agent for students from an [Agentforce Employee Agent template](https://help.salesforce.com/s/articleView?id=ai.agent_employee_agent_setup.htm&language=en_US).
    
    As part of the setup process, add the Self Serve Student Goals topic to your agent.
11. Complete your setup and customize the Student Goals Agent.
    1. From Setup, in the Quick Find box, find and select **Agentforce Agents**.
    2. Open your Student Goals Agent.
    3. Use the tabs to access more configuration options. See [Manage Agent Settings](https://help.salesforce.com/s/articleView?id=sf.copilot_setup_settings.htm&language=en_US).
12. Add the Student Goals Agent for students agent to your [Experience Cloud site with Messaging for Web](https://help.salesforce.com/s/articleView?id=ai.agent_deploy_emp_messaging.htm&language=en_US).
13. Control user access to individual Agentforce Employee agents (AEAs) by using permission sets or profiles. See [Manage Employee Agent Access](https://help.salesforce.com/s/articleView?id=ai.agent_manage_aea_access.htm&language=en_US).

See Also:

- [Education Cloud Editions and Permissions](https://help.salesforce.com/s/articleView?id=sfdo.ec_education_cloud_permission_sets.htm&release=264.0.0&type=5 "Review the supported editions for Education Cloud. Then learn about permissions and how to assign them.")
- [Configure Permissions and Access in Permission Sets](https://help.salesforce.com/s/articleView?id=platform.perm_sets_permissions_access.htm&language=en_US)
- [Set Your Internal Organization-Wide Sharing Settings](https://help.salesforce.com/s/articleView?id=platform.admin_sharing.htm&language=en_US)