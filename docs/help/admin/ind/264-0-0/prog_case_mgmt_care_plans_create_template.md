---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b318cab0c87294619d82d25e49b6594c817bed3317fe66481fd2ae95936f8433
title: Create a Care Plan Template
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/prog_case_mgmt_care_plans_create_template.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.prog_case_mgmt_care_plans_create_template.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 30a6d5d8375088b59219c5f128c9fe311c32abb25a945b1c5b257aafa2eb49a4
description: Create care plan templates with benefits, goals, and tasks that you can easily reuse to connect individuals with standard types of services and support. Use care plan templates to deliver benefits consistently and expediently. Talk to your Salesforce admin about being able to clone care plan templates.
products:
  - Industry Solutions
  - Education
  - Nonprofit
  - Public Sector
release: "264"
---
# Create a Care Plan Template

Create care plan templates with benefits, goals, and tasks that you can easily reuse to connect individuals with standard types of services and support. Use care plan templates to deliver benefits consistently and expediently. Talk to your Salesforce admin about being able to clone care plan templates.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Education Cloud, Nonprofit Cloud, and Public Sector Solutions. <a href="https://help.salesforce.com/s/articleView?id=ind.prog_case_mgmt_care_plans_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products, editions, and permissions for Care Plans. Then learn about how your product handles permissions and how to assign them.">View edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d20171e61">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d20171e61 ">To create care plan templates:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d20171e61 ">
              <p>Care Plans Access permission set</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Education Cloud Full Access permission set</p>
            </td>

          </tr>
        </tbody>
      </table>

A care plan template is a blueprint of benefits, goals, and tasks to help individuals improve their circumstances and achieve positive outcomes. Create care plan templates to address health, safety, well-being, and other personal and social issues. For example, create an employment assistance care plan template that caseworkers and other staff members can use to accelerate the development of an individualized care plan for an unemployed individual. When you create a care plan from a template for a specific case, you can use it as is or customize it for a particular individual’s needs.

1. From the App Launcher, find and select **Care Plan Templates**.
2. Click **New**.
    
    Talk to your Salesforce admin about creating a button to clone a care plan template and its related care plan template goals, care plan template benefits, and action plan template assignments.
3. Enter a name for the template that reflects the assistance scenario.
    
    For example, Stable Employment or Healthy Household.
4. Select **Draft** as the status.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-program_case_management-264-0-0-production-enus/8f23355f-d41d-40a1-996a-f943fbf3e4d3/images/icon_note.png)
    
    Note You can’t edit a care plan template after it’s published. Don’t publish the template until you add goals and benefits.
5. Save your work.
6. On the Care Plan Template Goal related list, add goals.
    - To add one goal, click **New**. Select a goal definition, set the priority, and save your changes.
    - To add multiple goals, click **Add Goals**. Search for and select the goal definitions. Adjust the priority, and save your changes.
7. On the Care Plan Template Benefit related list, add benefits.
    - To add one benefit, click **New**. Select a benefit, set the priority, and save your changes.
    - To add multiple benefits, click **Add Benefits**. Search for and select the benefits. Adjust the priority, and save your changes.
8. To add tasks, go to the Action Plan Template Assignment related list, click **New**, and then select the action plan template version.
9. To see the hierarchy of the template’s goal definitions and benefits, go to the Preview tab.
10. When you’re satisfied with the care plan template, publish it.
    
    1. Click ![Show More icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-program_case_management-264-0-0-production-enus/8f23355f-d41d-40a1-996a-f943fbf3e4d3/program_case_management/images/prog_case_mgmt_show_more_icon.png), and select **Edit**.
    2. Select **Published** as the status.
    3. Save your changes.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-program_case_management-264-0-0-production-enus/8f23355f-d41d-40a1-996a-f943fbf3e4d3/images/icon_note.png)
    
    Note To create a care plan from a care plan template, the template must be published.