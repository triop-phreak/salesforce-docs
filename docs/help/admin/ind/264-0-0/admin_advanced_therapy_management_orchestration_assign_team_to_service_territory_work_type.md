---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0c67ee7b66de988566b6c8a64ac8f6fe23726bc57ab86e7fd22712ea340ab468
title: Assign a Team to a Service Territory Work Type Record
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_advanced_therapy_management_orchestration_assign_team_to_service_territory_work_type.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_advanced_therapy_management_orchestration_assign_team_to_service_territory_work_type.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 06e1f80bf55ded5484f1aee4e2d427436c589e29f88fc9df15bd20cf316da4ac
description: In an advanced therapy, work types like apheresis are performed at service territories like a hospital or clinic. Care teams are set up at each territory for each work type based on the user or team member performing the therapy task. To associate a therapy task with a role, first assign a team to a service territory work type record.
products:
  - Life Sciences
release: "264"
---
# Assign a Team to a Service Territory Work Type Record

In an advanced therapy, work types like apheresis are performed at service territories like a hospital or clinic. Care teams are set up at each territory for each work type based on the user or team member performing the therapy task. To associate a therapy task with a role, first assign a team to a service territory work type record.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d202424e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d202424e66 ">To add a team:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d202424e66 ">Health Cloud Advanced Therapy Orchestration permission set</td>

          </tr>
        </tbody>
      </table>

As a prerequisite, make sure you create an org-level team and create records for the associated team members.

1. From the App Launcher, find and select **Service Territories**.
2. Select the appropriate service territory associated with your therapy’s work procedure step or a work type.
3. In the Related tab, go to Service Territory Work Type.
4. Select an existing service territory work type record.
5. Click ![Edit](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/life_sciences/images/hc_edit.png) next to Teams.
6. Select the team you created.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)
    
    Note Make sure a matching team is found and that the Service Appointment record includes both Work Type and Service Territory details. If this information is missing, the task’s AssignedToId will remain null until those values are populated.
7. Save your changes.