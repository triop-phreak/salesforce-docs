---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 92b077d1681c50fbb8b421221115022d7ab3fb5be8bb7c3992fa6c534329bff9
title: Generate Customized Work Order Steps or Therapy Tasks for Users
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_advanced_therapy_management_orchestration_generate_customized_work_order_steps.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_advanced_therapy_management_orchestration_generate_customized_work_order_steps.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ada4d9707a4b873ee6e8f36ef86c1257010b417480464094d94bbc42b28405fe
description: The Generate Work Order Steps for Patient Intake flow and the Generate Work Order Steps for Apheresis flow create runtime records of care program enrollee work order steps. Care program enrollee work order steps are then assigned to different stakeholders as tasks in a therapy. For example, Biosample Collection is a care program enrollee work order step or a task assigned to a lab technician. You can clone the flows to create work order steps for other therapy stages like Manufacturing and Infusion. Also, you can customize the default flows to add, remove, or modify work order steps for apheresis and patient intake, and delegate tasks to various stakeholders in your org.
products:
  - Life Sciences
release: "264"
---
# Generate Customized Work Order Steps or Therapy Tasks for Users

The Generate Work Order Steps for Patient Intake flow and the Generate Work Order Steps for Apheresis flow create runtime records of care program enrollee work order steps. Care program enrollee work order steps are then assigned to different stakeholders as tasks in a therapy. For example, Biosample Collection is a care program enrollee work order step or a task assigned to a lab technician. You can clone the flows to create work order steps for other therapy stages like Manufacturing and Infusion. Also, you can customize the default flows to add, remove, or modify work order steps for apheresis and patient intake, and delegate tasks to various stakeholders in your org.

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
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d130189e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d130189e66 ">To customize therapy orchestration flows:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d130189e66 ">Health Cloud Advanced Therapy Orchestration permission set</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note Starting from Winter ‘24, you can’t view or add new data in the Associated Flow Name field on the Work Procedure Step object. You can continue executing the Generate Work Order Steps for Patient Intake and Generate Work Order Steps for Apheresis flows using data that was stored in the Associated Flow Name field before Winter ‘24. However, this approach isn’t recommended. Instead, create records for substages in a therapy stage using Work Type Step records, and associate an action plan template with the work type step to create therapy tasks.

1. From Setup, enter Flows, and then select **Flows**.
2. Select the Generate Work Order Steps for Patient Intake flow or the Generate Work Order Steps for Apheresis flow.
3. Click **Save As**.
4. Enter a name for your new flow. The API name is auto-populated.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_tip.png)
    
    Tip Make a note of the API name as you must add it to the work procedure step record.
5. Make the following customizations.
    1. To add a care program enrollee work order step, click the ![Plus sign](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/life_sciences/images/plus_icon_flow_builder.png) between action elements.
    2. Select **Action**.
    3. In the New Action, for Action, select **Create Care Program Enrollee Work Order Step**.
    4. Enter a label. For example, Check Medication History. The API name is auto-populated.
    5. In Action Plan Template ID, add the ID of the published action plan template you created for a task specific to the new work order step.
        
        The Action Plan Template ID is in the URL of the browser on the Action Plan Template’s record.
    6. For Care Program Enrollee ID, select **recordId**.
    7. Select the label you created for the work order step.
    8. Add a sequence number.
    9. Save your changes.
    10. From the App Launcher, find and select **Work Procedure Steps**.
    11. Select the work procedure step where you want to add the new care program enrollee work order step.
    12. Click ![Edit](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/life_sciences/images/hc_edit.png) next to Associated Flow Name.
    13. Add the API name of the flow you created.
    14. Save your changes.

#### See Also

- [_Salesforce Help_: Add and Edit Elements](https://help.salesforce.com/s/articleView?id=platform.flow_build_elements.htm&type=5&language=en_US)