---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 73e38d8f8454bceb0b4296e888ba2e79013bcacd546d0169c481bf9276e2327f
title: The Typical Day of a Care Coordinator using Integrated Care Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_integrated_care_management_workflow.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_integrated_care_management_workflow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 045bf08ae772782bea163d752ddf0564332d8a15883e2cf1157ee98fc68ecfb8
description: Integrated Care Management helps care coordinators streamline the creation of care plans for their patients or members.
products:
  - Health
release: "264"
---
# The Typical Day of a Care Coordinator using Integrated Care Management

Integrated Care Management helps care coordinators streamline the creation of care plans for their patients or members.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: Lightning Experience</p>
            <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health
              Cloud</p>
          </td>

        </tr>
      </tbody>
    </table>

At a high level, here’s how Integrated Care Management plays a part in your typical day.

- You start your day and notice that Charles Green has been recently diagnosed with hypertension but he hasn’t taken any medication. So, you create a care gap for him.
- You realize the need for a care plan to manage his hypertension and close his care gap. You discuss this with Charles so that he knows the plan.
- In Health Cloud, you go to Charles’ person account page to start creating his care plan. Alternatively, you can go to an appropriate case or clinical service request record page to access the care plan interface.
- You create the care plan using a related assessment Charles has completed, his care gap, or a care plan template for hypertension.
- You navigate to the care plan’s case record and add members to the case team.
- You reassign intervention tasks to the appropriate case team members.
- Now that Charles has a care plan for his hypertension and he’s taking the recommended treatment and medication, you can close his care gap.

Now let’s see how you can perform these tasks with Integrated Care Management.

1. **[Evaluate a Measure to Create a Care Gap](https://help.salesforce.com/s/articleView?id=ind.hc_integrated_care_management_evaluate_measure_to_create_care_gap.htm&release=264.0.0&type=5)**  
    Evaluate a clinical measure and identify gaps in patient care.
2. **[Create a Care Plan from Care Gaps](https://help.salesforce.com/s/articleView?id=ind.hc_integrated_care_management_create_care_plan_from_care_gaps.htm&release=264.0.0&type=5)**  
    Create a care plan for a patient using open care gaps. If the care gaps are associated with problem definitions, you can also add goals and interventions to the care plan.
3. **[Complete an Assessment for Integrated Care Management](https://help.salesforce.com/s/articleView?id=ind.hc_integrated_care_management_complete_assessment.htm&release=264.0.0&type=5)**  
    Use Discovery Framework-based internal assessments configured in Salesforce, MCG assessments, and suggested assessments to gather health-related information from your patients or members. After you’ve collected that information, you can use it to create care plans.
4. **[Create an Enhanced Care Plan from Assessments](https://help.salesforce.com/s/articleView?id=ind.hc_integrated_care_management_create_care_plan_with_workflow.htm&release=264.0.0&type=5)**  
    Create care plans from completed assessments using an OmniScript flow. When you use this work flow, Integrated Care Management gives you recommendations for what problems, goals, and interventions you should add in the care plan.
5. **[Create an Enhanced Care Plan Using Care Plan Templates](https://help.salesforce.com/s/articleView?id=ind.hc_integrated_care_management_create_care_plan_with_templates.htm&release=264.0.0&type=5)**  
    Create care plans from care plan templates using an OmniScript flow. When you use this work flow, Integrated Care Management gives you recommendations for what problems, goals, and interventions you should add in the care plan based on the selected templates.
6. **[Add Conditions to an Existing Care Plan](https://help.salesforce.com/s/articleView?id=ind.hc_integrated_care_management_add_problems.htm&release=264.0.0&type=5)**  
    You can add more conditions to an existing care plan from the care plan user interface on the patient account, case, or clinical service request record page.
7. **[Add Social Determinants to an Existing Care Plan](https://help.salesforce.com/s/articleView?id=ind.hc_integrated_care_management_add_social_determinants.htm&release=264.0.0&type=5)**  
    You can add more social determinants to an existing care plan from the care plan interface on the patient account, case, or clinical service request record page.
8. **[Add Goals to an Existing Care Plan](https://help.salesforce.com/s/articleView?id=ind.hc_integrated_care_management_add_goals.htm&release=264.0.0&type=5)**  
    You can add more conditions to an existing care plan from the care plan interface on the patient account, case, or clinical service request record page.
9. **[Add Interventions to an Existing Care Plan](https://help.salesforce.com/s/articleView?id=ind.hc_integrated_care_management_add_interventions.htm&release=264.0.0&type=5)**  
    You can add interventions to an existing care plan by creating Task records. If you’re adding interventions for problems or goals that already have action plans, you can create action plan tasks. If you’re adding interventions for problems or goals that don’t have action plans or are created manually, you have to create standard tasks.
10. **[Add Care Team Members](https://help.salesforce.com/s/articleView?id=ind.hc_integrated_care_management_add_care_team.htm&release=264.0.0&type=5)**  
    A patient or member’s care team is responsible for executing the interventions assigned in their care plan. You can assign a care team to a care plan by going to its Case record and adding case team members there.
11. **[Delegate Interventions to Care Team Members](https://help.salesforce.com/s/articleView?id=ind.hc_integrated_care_management_assign_interventions.htm&release=264.0.0&type=5)**  
    When you manually add interventions to care plans, you also specify who’s responsible for those interventions. However, the interventions created by the Integrated Care Management work flow are automatically assigned to you. You can delegate those interventions to care team members from the Action Plans page.
12. **[Mark an Intervention as Complete](https://help.salesforce.com/s/articleView?id=ind.hc_integrated_care_management_complete_interventions.htm&release=264.0.0&type=5)**  
    After you complete an intervention that’s assigned to you, you have to mark it as complete in the system. To make this change, you go to the care plan, problem, or goal page that the intervention is added to and select the intervention in the activity pane.
13. **[Update Care Plans](https://help.salesforce.com/s/articleView?id=ind.hc_integrated_care_management_update_care_plans.htm&release=264.0.0&type=5)**  
    Update existing care plans by adding new problems, goals, and interventions using Discovery Framework-based internal assessments, MCG assessments, and predefined care plan templates. You can maintain a single, comprehensive care plan for a patient, instead of creating a new care plan every time you want to update the components. This makes it easier to manage patient care.
14. **[Track MCG Assessment History](https://help.salesforce.com/s/articleView?id=ind.hc_integrated_care_management_mcg_assessment_history.htm&release=264.0.0&type=5)**  
    Access every instance of an MCG assessment from a single place using the Assessment History component.