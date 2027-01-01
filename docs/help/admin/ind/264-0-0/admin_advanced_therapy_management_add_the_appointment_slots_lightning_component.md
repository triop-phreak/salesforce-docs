---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 92068c762e35cde03635df33080a9c198e8efb8115b4a598cbfbf951e6ef5935
title: Add the Appointment Slots Lightning Component to a Record Page
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_advanced_therapy_management_add_the_appointment_slots_lightning_component.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_advanced_therapy_management_add_the_appointment_slots_lightning_component.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 14828a3b3e73149d434093cf175b473227eb15b2ceed44141dcd3a56c6c9822f
description: Enable users to view and manage their scheduled and canceled appointments, and create new ones, by adding the Appointment Slots Lightning component to a record page. You can configure the Appointment Slots Lightning component on the record page of an Account, Case, Opportunity, or Care Program Enrollee object.
products:
  - Life Sciences
release: "264"
---
# Add the Appointment Slots Lightning Component to a Record Page

Enable users to view and manage their scheduled and canceled appointments, and create new ones, by adding the Appointment Slots Lightning component to a record page. You can configure the Appointment Slots Lightning component on the record page of an Account, Case, Opportunity, or Care Program Enrollee object.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d212945e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d212945e66 ">To access Multi-Step Scheduling features:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d212945e66 ">
              <p>Multi-Step Scheduling permission set</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Manage Multi-Step Scheduling
                features</p>
            </td>

          </tr>
        </tbody>
      </table>

1. Go to the record page where you want to add the Lightning component.
2. Select ![Gear icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/life_sciences/images/advanced_therapy_user_gear.png) and then select **Edit Page**.
3. In Lightning App Builder, drag the Appointment Slots component onto an editable part of the page.
    
    ![Care Program Enrollee record page in Lightning App Builder, with the Appointment Slots component added to the record page.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/life_sciences/images/admin_advanced_therapy_management_lightning_app_builder.png)
4. In the Properties pane, select **Book New Slots**, **Reschedule Slots**, and **Cancel Slots**.
5. Save and activate your changes.
6. Assign as the org default.