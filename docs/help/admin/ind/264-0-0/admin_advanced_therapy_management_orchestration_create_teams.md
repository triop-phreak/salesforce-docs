---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9878674f0ea2b7fcfb0d0fc7bc8f33312a692140908ff22d253f0089db677977
title: Create Teams and Team Members for Therapy Orchestration
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_advanced_therapy_management_orchestration_create_teams.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_advanced_therapy_management_orchestration_create_teams.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0460f7e1ccaaadac28c4963a2c83e32c8dd707706a50962fbfc55f0ef69f5950
description: Help enhance the quality of care offered to advanced therapy patients by setting up teams per service territory, per work type (stage), and per user. Configure team members, assign a participant role, and associate the team member records with users in your org who perform the tasks.
products:
  - Life Sciences
release: "264"
---
# Create Teams and Team Members for Therapy Orchestration

Help enhance the quality of care offered to advanced therapy patients by setting up teams per service territory, per work type (stage), and per user. Configure team members, assign a participant role, and associate the team member records with users in your org who perform the tasks.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d228162e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d228162e66 ">To create teams and team member records:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d228162e66 ">Health Cloud Advanced Therapy Orchestration permission set</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Teams**.
2. Click **New**.
3. In the New Team window, add the following changes.
    1. Enter a name for your team.
    2. In Status, select **Active**.
4. From the App Launcher, find and select **Team Members**.
5. Click **New**.
6. In the New Team Member window, add the following changes.
    1. For Role, select a participant role.
    2. For Team, select the team you created.
    3. In Member, first select **User**, and then search and select a user who is part of the team. Alternatively, select Group, and then search and select a user group.
        
        ![Group and User dropdown options in the Member field of a new Team Member record.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/life_sciences/images/atm_user_group.png)
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)
        
        Note To select a group, first create the group in Public Groups in Settings, and add the users you want to include. See [Set Up User Groups for Care Teams](https://help.salesforce.com/s/articleView?id=ind.hc_admin_advanced_therapy_management_orchestration_user_group.htm&release=264.0.0&type=5 "Help your care team perform therapy tasks faster by assigning assessment or digital verification tasks to a user group rather than a single user. With user groups you can configure more than one user in a role, such as a doctor or clinician, who can perform the same task. For example, you can select user groups as designated verifiers in electronic signature trails. Any user in the user group can sign the digital verification record.") for more information.
7. Save your changes.