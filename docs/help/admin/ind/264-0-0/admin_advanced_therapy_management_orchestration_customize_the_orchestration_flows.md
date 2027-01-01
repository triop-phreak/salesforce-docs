---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6328decbf0efc640c4a0bfd9e528159305879f6c0a18d453d2c7fc633a236699
title: Prepare to Run the Therapy Orchestration Flows in Advanced Therapies
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_advanced_therapy_management_orchestration_customize_the_orchestration_flows.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_advanced_therapy_management_orchestration_customize_the_orchestration_flows.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 18d4d7d81645752b15b90cc1ba101fcdafde23752bc6f2b5d4a1016db16b8ff6
description: Therapy Orchestration’s flows are highly flexible and you can customize them according to the needs of your Salesforce org. Add, remove, and modify therapy stages and steps, and create action plan templates for the different stakeholders in a therapy. Create work type steps to represent each therapy step and associate it with an action plan template. Add team members who can be assigned a task in a therapy step.
products:
  - Life Sciences
release: "264"
---
# Prepare to Run the Therapy Orchestration Flows in Advanced Therapies

Therapy Orchestration’s flows are highly flexible and you can customize them according to the needs of your Salesforce org. Add, remove, and modify therapy stages and steps, and create action plan templates for the different stakeholders in a therapy. Create work type steps to represent each therapy step and associate it with an action plan template. Add team members who can be assigned a task in a therapy step.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: Lightning Experience</p>
            <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud
              or Life Sciences Cloud</p>
          </td>

        </tr>
      </tbody>
    </table>

Here’s a video of the process to help you get started.

If you aren’t able to watch the video in full screen mode, open the video on a new tab: [![Watch video](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/life_sciences/images/play_btn.png)Prepare to Use Advanced Therapy Orchestration](https://salesforce.vidyard.com/watch/guo6aP3KYrZuctDBZaFkDP).

- **[Set Up Participant Roles for Therapy Orchestration](https://help.salesforce.com/s/articleView?id=ind.admin_advanced_therapy_management_orchestration_set_up_participant_roles.htm&release=264.0.0&type=5)**  
    Configure participant roles before you assign tasks or care program enrollee work order steps to users in your org. When you create teams dedicated to performing a work type in your org, assign roles to the team members so that they can perform the therapy tasks.
- **[Set Up User Groups for Care Teams](https://help.salesforce.com/s/articleView?id=ind.hc_admin_advanced_therapy_management_orchestration_user_group.htm&release=264.0.0&type=5)**  
    Help your care team perform therapy tasks faster by assigning assessment or digital verification tasks to a user group rather than a single user. With user groups you can configure more than one user in a role, such as a doctor or clinician, who can perform the same task. For example, you can select user groups as designated verifiers in electronic signature trails. Any user in the user group can sign the digital verification record.
- **[Create Teams and Team Members for Therapy Orchestration](https://help.salesforce.com/s/articleView?id=ind.admin_advanced_therapy_management_orchestration_create_teams.htm&release=264.0.0&type=5)**  
    Help enhance the quality of care offered to advanced therapy patients by setting up teams per service territory, per work type (stage), and per user. Configure team members, assign a participant role, and associate the team member records with users in your org who perform the tasks.
- **[Create Action Plan Templates for Therapy Orchestration](https://help.salesforce.com/s/articleView?id=ind.admin_advanced_therapy_management_orchestration_create_action_plan_templates.htm&release=264.0.0&type=5)**  
    Action plan templates are a reusable set of action items or activities used in therapy orchestration to create therapy tasks.
- **[Create a Task Flow for Action Plan Templates in Advanced Therapies](https://help.salesforce.com/s/articleView?id=ind.admin_advanced_therapy_management_orchestration_create_a_flow_task.htm&release=264.0.0&type=5)**  
    Help stakeholders in a therapy step perform actions by adding flows to action plan templates and assigning the flows to participant roles.
- **[Create a Component Task for Action Plan Templates in Therapy Orchestration](https://help.salesforce.com/s/articleView?id=ind.admin_advanced_therapy_management_orchestration_create_a_component_task_for_action_plan_templates.htm&release=264.0.0&type=5)**  
    Create component tasks using Lightning Web components that help users navigate to different screens to complete tasks assigned to them.
- **[Publish the Action Plan Template for Therapy Orchestration](https://help.salesforce.com/s/articleView?id=ind.admin_advanced_therapy_management_orchestration_publish_the_action_plan_template.htm&release=264.0.0&type=5)**  
    You must publish an action plan template before you can associate it with a work type step record. You can’t edit published action plan templates, so make sure you create task flows and component tasks before you publish a template.
- **[Set Up a Work Type Step in Advanced Therapy Management](https://help.salesforce.com/s/articleView?id=ind.hc_admin_advanced_therapy_management_set_up_work_type_steps.htm&release=264.0.0&type=5)**  
    A work type step, also called a milestone, refers to a step within a therapy stage. A stage is represented by a work type or work procedure step record. You can break a stage into work type steps with their own lead time. Create a work type step and assign a default lead time for the record, or override the default lead time settings based on your requirements. Also, associate a work type step with an action plan template to create the therapy tasks that are part of the work type step.
- **[Clone and Customize the Orchestration Flow in Advanced Therapies](https://help.salesforce.com/s/articleView?id=ind.admin_advanced_therapy_management_orchestration_clone_orchestration_flow.htm&release=264.0.0&type=5)**  
    To modify the default configurations and modify the orchestration according to your requirements, clone the Process Advanced Therapy Work Orders orchestration flow. If you want to add your own evaluation flow, you can add it here.
- **[Assign a Team to a Service Territory Work Type Record](https://help.salesforce.com/s/articleView?id=ind.admin_advanced_therapy_management_orchestration_assign_team_to_service_territory_work_type.htm&release=264.0.0&type=5)**  
    In an advanced therapy, work types like apheresis are performed at service territories like a hospital or clinic. Care teams are set up at each territory for each work type based on the user or team member performing the therapy task. To associate a therapy task with a role, first assign a team to a service territory work type record.