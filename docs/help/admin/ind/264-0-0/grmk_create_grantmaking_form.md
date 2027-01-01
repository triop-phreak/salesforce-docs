---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1454bd887071e713f39b65d10f49485fb63d66d334ae06f4881d499a0445498d
title: Create a Form
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/grmk_create_grantmaking_form.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.grmk_create_grantmaking_form.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f3f40615b0569faa195b1090ac8c5b72d9f0c8358ff553aa92f85fc54144e6d9
description: Use your objects and Omnistudio components or flows to create multi-section or multi-phase applications and forms. If the object that you use for your form sections works with action plan templates, use action plan templates to bundle Form Sections and provide a consistent presentation to applicants. All form components, including Overview, Section, and Review, are fully responsive and mobile-friendly for a powerful user experience on any device.
products:
  - Cross Cloud
release: "264"
---
# Create a Form

Use your objects and Omnistudio components or flows to create multi-section or multi-phase applications and forms. If the object that you use for your form sections works with action plan templates, use action plan templates to bundle Form Sections and provide a consistent presentation to applicants. All form components, including Overview, Section, and Review, are fully responsive and mobile-friendly for a powerful user experience on any device.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Nonprofit Cloud for Grantmaking and Public Sector Solutions. <a href="https://help.salesforce.com/s/articleView?id=ind.grmk_form_framework_editions_permissions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Form Framework. Then, learn about how your product handles permissions and how to assign them.">View edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d298e66">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d298e66 ">To create forms:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d298e66 ">Form Framework Manager permission set</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d298e66 ">To create forms for your objects:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d298e66 ">Read, Create, and Edit on the objects included in the form</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d298e66 ">To create and activate versions of Omnistudio components:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d298e66 ">Omnistudio Admin permission set</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d298e66 ">To manage flows:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d298e66 ">Manage Flow user permission</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d298e66 ">To create Action Plans:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d298e66 ">Read, Create, and Edit on action plans</td>

          </tr>
        </tbody>
      </table>

1. Create editable and viewable form sections by using [Omniscripts](https://help.salesforce.com/s/articleView?id=xcloud.os_omniscripts.htm&type=5&language=en_US), [Flexcards](https://help.salesforce.com/s/articleView?id=xcloud.os_flexcards.htm&type=5&language=en_US), or [flows](https://help.salesforce.com/s/articleView?id=platform.flow.htm&type=5&language=en_US).
    
    Use the Related Files component in a screen element to show a related list of files in the flow. Use this component to see a list of the uploaded files, or to upload files to complete the task.
2. [Create application render method records](https://help.salesforce.com/s/articleView?id=ind.grmk_form_framework_create_application_render_methods.htm&release=264.0.0&type=5 "Create application render method records for each Omniscript, Flexcard, or flow that you want to use in your application.") that indicate the Omniscripts, Flexcards, or flows to use for editable or viewable form sections.
3. [Link application render method to an application stage definition for a form.](https://help.salesforce.com/s/articleView?id=ind.grmk_form_framework_link_application_render_method_to_application_stage_definition.htm&release=264.0.0&type=5 "Create application render method assignment records to connect your application stage definitions to their corresponding application render methods.").
4. [Configure form and application components.](https://help.salesforce.com/s/articleView?id=ind.grmk_form_application_components.htm&release=264.0.0&type=5 "Use Form Framework components on Lightning record pages and Experience Cloud sites to guide users through completing and reviewing forms. The default compact layout for the object determines the fields that Salesforce shows to the applicant in each section. All form components, including Overview, Section, and Review, are fully responsive and mobile-friendly for a powerful user experience on any device.").

## Manage Form Sections

If the object that you use connects to action plan templates, use action plan templates and tasks to reduce the time it takes for ongoing setup of tasks or sections. Alternatively, manage ad hoc task or section records manually without action plan templates.

1. [Create action plan templates](https://help.salesforce.com/s/articleView?id=ind.fsc_action_plans_create_action_plan_templates.htm&type=5&language=en_US) and select the target object that represents the form.
    
    For example, select **Application Form** on the action plan template.
2. [Add sections to a form with action plan tasks](https://help.salesforce.com/s/articleView?id=ind.grmk_form_framework_add_sections_to_form_action_plan_tasks.htm&release=264.0.0&type=5 "Action plan tasks on a template create the sections of an application or form.").
3. To configure ad hoc tasks or sections that aren’t associated with action plans, create task or section records.
    
    For an application, create intake form sections for each section. Use the Sequence Number field on the intake form sections to designate the section order on the form.
    
    In a form that includes sections created from an action plan, these ad hoc tasks are shown under the Additional Sections header on the form.