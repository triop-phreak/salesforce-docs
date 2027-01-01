---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4d5ca702d77fd60018d86a2c908cd38f1b492f3e46ffd788ae51c08306434ba9
title: Create a Stage Definition
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/stage_management_create_stage_definition.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.stage_management_create_stage_definition.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1c690ed2022b7bb9ce96cf73bc4290792126cc6f68238e407f198ebba15d75db
description: Stage definitions specify the object and field used to configure Stage Management. ‌Stage definitions form the foundation for Stage Management configurations. Create stage definitions for different record types by using templates.
products:
  - Manufacturing
release: "264"
---
# Create a Stage Definition

Stage definitions specify the object and field used to configure Stage Management. ‌Stage definitions form the foundation for Stage Management configurations. Create stage definitions for different record types by using templates.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Automotive Cloud, Education Cloud, Financial Services Cloud, Health Cloud, Insurance Cloud, Life Sciences Cloud, and Manufacturing Cloud. <a href="https://help.salesforce.com/s/articleView?id=ind.stage_management_editions_permissions.htm&amp;language=en_US" target="_blank">View edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d640e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d640e66 ">To configure stage management:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d640e66 ">Stage Management Design User</td>

          </tr>
        </tbody>
      </table>

1. From Setup, find and then select **Stage Definitions**.
2. To create a stage definition, click **New**.
    
    ![New Stage Definition showing New and Use a Template options.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-stage_management-264-0-0-production-enus/30eec83e-5611-40a9-8b0c-95c8c4571d78/stage_management/images/new_stage_definition.png)
3. To create a stage definition from scratch, select **New**.
    1. Enter details such as name, developer name.
    2. Select a reference object.
    3. If necessary, select the record type.
    4. Select the reference object field.
    5. Enter a description.
4. Select a template to create a stage definition.
    1. Select an object to narrow down the list of available templates.
    2. If necessary, select a template to preview.
    3. Click **Next**.
    4. Enter the details such as name and developer name, and then select the record type.
        
        Reference Object and Reference Object Field are prepopulated with the values from the template and can’t be modified.
    5. Click **Next**.
    6. In the New Record Stage column, select the stages that you want to map for the new definition.
5. Save your changes and publish the stage definition.

- **[Set Up Stage Transitions](https://help.salesforce.com/s/articleView?id=ind.stage_management_set_up_stage_transitions.htm&release=264.0.0&type=5)**  
    Specify the criteria and conditions to facilitate the transition between the business process stages. Use stage transition to configure stage movement from one stage to another. For example, to configure the stage management for customer onboarding, define the stage transition to move from the Application Intake stage to the Risk Screening stage.
- **[Add Step Definitions](https://help.salesforce.com/s/articleView?id=ind.stage_management_define_stage_transition_rules.htm&release=264.0.0&type=5)**  
    Use stage transition rules to add user access control and to define a transition plan for each stage and stage transition. Select the type of permissions to specify the users who can perform the stage transition. Add the criteria and conditions to run the step definitions.
- **[Configure Criteria and Conditions for Child Objects](https://help.salesforce.com/s/articleView?id=ind.stage_management_configure_child_objects.htm&release=264.0.0&type=5)**  
    Control when parent object stage transitions occur. By evaluating the state of child records before a parent object can advance to the next stage. This evaluation makes sure that transitions align with your business process requirements.
- **[Control When a Step Runs with Inline Conditions in Stage Management](https://help.salesforce.com/s/articleView?id=ind.stage_management_control_step_execution_inline_conditions.htm&release=264.0.0&type=5)**  
    Add conditions directly to a step definition to control whether the step runs or is skipped, without creating an expression set.
- **[Use Expression Sets to Control Step Execution](https://help.salesforce.com/s/articleView?id=ind.stage_management_control_step_execution_using_expression_set.htm&release=264.0.0&type=5)**  
    Automate complex decision-making processes by using predefined logic in expression sets to determine whether a step definition must be executed or skipped.
- **[Add an On-Demand Step Definition](https://help.salesforce.com/s/articleView?id=ind.stage_management_add_on_demand_step.htm&release=264.0.0&type=5)**  
    Mark a step definition as eligible for on-demand execution so users can run the associated task outside the planned stage transition. Define the name, step type, and the criteria that determine when the step is available.
- **[Clone Stage Definitions](https://help.salesforce.com/s/articleView?id=ind.stage_management_clone_stage_definitions.htm&release=264.0.0&type=5)**  
    Create stage definitions for similar business processes applicable to different record types by cloning stage definitions. Clone a stage definition and map the stages from the existing definition to the new one.