---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7cee28ec449f5bec46bad1c5d7dc3c8ac6483621e94a8d5021a3464c79df48ed
title: Care Management (Managed Package Feature)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/landing_care_plans.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.landing_care_plans.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2da8bea3f6c1e4269a77b36610379fe14e71ed97b0740501a2e8c22be7b91587
description: A care plan gives the healthcare team a history of the patient and the progress or challenges related to their health. Care plans can have any number of problems, goals, and tasks that you can track from the person's tab in the console. You can also manage the associated team of professional and personal caregivers from a care plan.
products:
  - Health
release: "264"
---
# Care Management (Managed Package Feature)

A care plan gives the healthcare team a history of the patient and the progress or challenges related to their health. Care plans can have any number of problems, goals, and tasks that you can track from the person's tab in the console. You can also manage the associated team of professional and personal caregivers from a care plan.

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

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)

Note To create care plans without the Health Cloud managed package, see [Integrated Care Management](https://help.salesforce.com/s/articleView?id=ind.hc_admin_integrated_care_management.htm&release=264.0.0&type=5 "Integrated Care Management helps your care managers create enhanced care plans and coordinate care more efficiently for their patients. The feature’s integration with Discovery Framework (Assessments) gives care managers recommendations when they create care plans. Integrated Care Management is built over Omnistudio, which gives you greater flexibility to customize the feature to your organization’s requirements.").

- **[Permissions Required for Care Plans](https://help.salesforce.com/s/articleView?id=ind.admin_care_plan_permissions.htm&release=264.0.0&type=5)**  
    Care plans are built using multiple objects. So, your users who aren’t admins require various permissions before they can create care plans.
- **[Create Roles for Care Team Members](https://help.salesforce.com/s/articleView?id=ind.admin_care_team_roles.htm&release=264.0.0&type=5)**  
    Care team member roles define the access that members have to information in the care plan.
- **[Customize Care Team Roles](https://help.salesforce.com/s/articleView?id=ind.admin_customize_delivered_roles.htm&release=264.0.0&type=5)**  
    The roles that people have in the healthcare world are incredibly varied. So you have the flexibility to change the standard Health Cloud roles to ones that reflect how your organization works.
- **[Remove the Care Team from Care Plan Creation](https://help.salesforce.com/s/articleView?id=ind.admin_care_plan_remove_care_team.htm&release=264.0.0&type=5)**  
    When you create care plans in Lightning Experience, you create a case for the care plan, add care team members, and apply care plan templates in a single flow. But if you prefer to use your custom triggers to add care teams, you can remove the care team section from the New Care Plan page.
- **[Multiple Care Plans](https://help.salesforce.com/s/articleView?id=ind.admin_multiple_care_plans.htm&release=264.0.0&type=5)**  
    When multiple care plans are enabled in your org, care coordinators can create one or more care plans per person, allowing more focused, manageable care components. All care plans for a given person appear in a condensed view within the console, allowing easy access to the underlying problems, goals, and tasks.
- **[Enable Care Coordinators to Create Multiple Care Plans](https://help.salesforce.com/s/articleView?id=ind.admin_add_multiple_care_plans.htm&release=264.0.0&type=5)**  
    Give care coordinators the ability to create one or more care plans per patient and organize a patient’s care into focused, manageable components. Before care coordinators can create multiple care plans, you must enable the option in your org.
- **[Create Multiple Care Plan Record Types](https://help.salesforce.com/s/articleView?id=ind.admin_care_plan_record_types.htm&release=264.0.0&type=5)**  
    Create custom care plan record types to give care coordinators the flexibility to use different types of care plans for the people they manage.
- **[Customize Problems and Goals](https://help.salesforce.com/s/articleView?id=ind.admin_customize_problems_goals.htm&release=264.0.0&type=5)**  
    You can customize problems and goals in Lightning Experience by editing the corresponding page layouts. In Salesforce Classic, use field sets to change the delivered pages. With field sets, you can add custom fields or change the order of existing fields on the pages used to create problems and goals.
- **[Enable Care Teams to Track Gaps](https://help.salesforce.com/s/articleView?id=ind.enable_care_gaps.htm&release=264.0.0&type=5)**  
    Health Cloud helps care providers identify and track gaps in a person's care where the care team can make a difference. To close a care gap, you tie it to a support process.
- **[Customize Tasks](https://help.salesforce.com/s/articleView?id=ind.admin_task_custom_overview.htm&release=264.0.0&type=5)**  
    Customize the task types, priority, and status fields on the New Task page. Edit to reflect the kinds of tasks care coordinators most often assign, and use rating terminology specific to your organization.
- **[Care Plan Templates Help Simplify Onboarding](https://help.salesforce.com/s/articleView?id=ind.care_plan_templates_intro.htm&release=264.0.0&type=5)**  
    Take the “work” out of workflows with care plan templates that let care coordinators create customized care plans with just a few clicks. Coordinators can add problems, goals, and tasks in bulk to a care plan. Predefined care plan templates reduce the time spent to create a care plan and enforce standards of care that improve healthcare outcomes.
- **[Enable Users to Apply Care Plan Templates Faster](https://help.salesforce.com/s/articleView?id=ind.admin_care_plan_apply_button.htm&release=264.0.0&type=5)**  
    Give your users the ability to apply care plan templates to existing care plans faster. Place the custom **Apply Care Plan Templates** button on the layout for the Care Plans page.