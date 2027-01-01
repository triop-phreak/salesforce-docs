---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6f562a8fe39efd60e71ad3e1d9656198e8323eca0d0199c155c4e268a47cc132
title: Set Up Participant Roles for Therapy Orchestration
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_advanced_therapy_management_orchestration_set_up_participant_roles.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_advanced_therapy_management_orchestration_set_up_participant_roles.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d3d195e4b17acea8cf454a8b488f66c2af14ad3339e467df1687d7f3ab0bc893
description: Configure participant roles before you assign tasks or care program enrollee work order steps to users in your org. When you create teams dedicated to performing a work type in your org, assign roles to the team members so that they can perform the therapy tasks.
products:
  - Life Sciences
release: "264"
---
# Set Up Participant Roles for Therapy Orchestration

Configure participant roles before you assign tasks or care program enrollee work order steps to users in your org. When you create teams dedicated to performing a work type in your org, assign roles to the team members so that they can perform the therapy tasks.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d131997e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d131997e66 ">To create participant roles:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d131997e66 ">Health Cloud Advanced Therapy Orchestration permission set</td>

          </tr>
        </tbody>
      </table>

You can also:

- Assign task flows and component tasks in action plan templates to participant roles.
- Select participant roles as designated verifiers for electronic signature records in signature trails. Any user who belongs to a selected participant role can sign the electronic signature record.

When you create a participant role, ensure the role links to a team member (user or user group), and that the team is assigned to a corresponding service territory work type.

1. From Setup, in the Quick Find box, enter Participant Roles, and then select **Participant Roles**.
2. To create a participant role, click **New**.
3. Enter a participant role name. The API name is auto-populated.
4. In Parent Object, select **Team**.
5. For Default Access Level, select **Read/Write**.
6. Select **Active**.
    
    ![A participant role called Apheresis Nurse, whose parent object is Team and default access is Read/Write.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/life_sciences/images/atm_orchestration_participant_role.png)
7. Save your changes.
8. Repeat these steps to create as many participant roles as needed.