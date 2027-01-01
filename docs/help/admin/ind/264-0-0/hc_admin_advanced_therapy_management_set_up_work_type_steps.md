---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c45cd787e9b8ae66322e36b6bd28597e22a6ea6d8f7e152ec29bddccf8f4d01a
title: Set Up a Work Type Step in Advanced Therapy Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_advanced_therapy_management_set_up_work_type_steps.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_advanced_therapy_management_set_up_work_type_steps.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4e464b9febac52dda7950a1779d3570afda1bd45125936412ac70e3a833796a4
description: A work type step, also called a milestone, refers to a step within a therapy stage. A stage is represented by a work type or work procedure step record. You can break a stage into work type steps with their own lead time. Create a work type step and assign a default lead time for the record, or override the default lead time settings based on your requirements. Also, associate a work type step with an action plan template to create the therapy tasks that are part of the work type step.
products:
  - Life Sciences
release: "264"
---
# Set Up a Work Type Step in Advanced Therapy Management

A work type step, also called a milestone, refers to a step within a therapy stage. A stage is represented by a work type or work procedure step record. You can break a stage into work type steps with their own lead time. Create a work type step and assign a default lead time for the record, or override the default lead time settings based on your requirements. Also, associate a work type step with an action plan template to create the therapy tasks that are part of the work type step.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d110425e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d110425e69 ">To access Multi-Step Scheduling features:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d110425e69 ">
              <p>Multi-Step Scheduling permission set</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Manage Multi-Step Scheduling
                features</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Work Type Steps**.
2. Click **New**.
3. Enter a name for the work type step.
4. Select the parent work type. For example, select **Apheresis**.
5. In lead time, add the number of days or hours required to complete the work type step.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)
    
    Note The sum of lead time of Work Type Steps mustn't exceed the lead time defined for a Work Procedure Step. The default lead time is in days. You can update the lead time unit in the work procedure record.
6. To indicate the order of the work type step, add a sequence number.
7. To indicate the therapy task that’s performed as part of the work type step, select the action plan template associated with the task.
    
    ![A new work type step record called Identity Verification, under the parent work type Apheresis.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/life_sciences/images/atm_work_type_step.png)
8. Save your changes.