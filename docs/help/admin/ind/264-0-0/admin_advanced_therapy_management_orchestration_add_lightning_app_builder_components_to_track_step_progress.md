---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 219dc0f4edec2bfa854c03136f4f5992f58977643c6c43a5dc9b286a7f400e78
title: Add Lightning App Builder Components to Track Step Progress
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_advanced_therapy_management_orchestration_add_lightning_app_builder_components_to_track_step_progress.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_advanced_therapy_management_orchestration_add_lightning_app_builder_components_to_track_step_progress.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4e4a1f8b72937901feccec0f4ffdbfa70285f4429f800ed32215500f066b1351
description: Help users track the progress of therapy steps or substages (work procedure steps) and tasks (care program enrollee work order steps) by adding the Work Procedure Step Progression and Work Order Step Progression components to the Care Program Enrollee record page. These components enable users to view completed, current, and upcoming tasks.
products:
  - Life Sciences
release: "264"
---
# Add Lightning App Builder Components to Track Step Progress

Help users track the progress of therapy steps or substages (work procedure steps) and tasks (care program enrollee work order steps) by adding the Work Procedure Step Progression and Work Order Step Progression components to the Care Program Enrollee record page. These components enable users to view completed, current, and upcoming tasks.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d214698e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d214698e66 ">To configure the component:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d214698e66 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Care Program Enrollees**.
2. Select a care program enrollee record, click ![Gear icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/life_sciences/images/advanced_therapy_user_gear.png), and then click **Edit Page**.
3. In Lightning App Builder, from the Standard list of components, drag the Work Order Step Progression component onto an editable part of the page. In the settings section, select:
    - **Allow optional tasks** to enable the users to add optional tasks to a step.
    - **Show refresh button** to show the refresh button in My Tasks.
    - **Show last refresh time** to show the time when My Tasks was last refreshed.
    - **Disable ad hoc task creation** to prevent users from creating ad hoc tasks.
4. In Lightning App Builder, from the Standard list of components, drag the Work Procedure Step Progression component onto an editable part of the page. In the settings section, select:
    - **Show refresh button** to show the refresh button in the stage progression section in the care program enrollee page.
    - **Show last refresh time** to show the time when the stage progression section in the care program enrollee page was last refreshed.
5. Activate the page as **Org Default**, **App Default**, or **App, Record Type, and Profile** depending on your requirements.
6. Click **Save**.