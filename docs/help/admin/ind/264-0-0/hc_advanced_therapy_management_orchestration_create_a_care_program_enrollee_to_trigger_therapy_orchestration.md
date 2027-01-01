---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5584676ff5f1145eccce40be311852c53643d9d718b5517e544b436a90858cda
title: Configure an Enrollee Record to Create Tasks and Custody Records
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_advanced_therapy_management_orchestration_create_a_care_program_enrollee_to_trigger_therapy_orchestration.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_advanced_therapy_management_orchestration_create_a_care_program_enrollee_to_trigger_therapy_orchestration.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0a2a7fe6bc0ba7da8363c3a31aac15d787dba10e16c7c15da66e17baae00f338
description: Therapy Orchestration executes auto-launched and record-triggered flows to generate therapy tasks and custody records. Create a care program enrollee record for an advanced therapy to automatically create tasks, custody items, custody chain entries, and electronic signature records.
products:
  - Life Sciences
release: "264"
---
# Configure an Enrollee Record to Create Tasks and Custody Records

Therapy Orchestration executes auto-launched and record-triggered flows to generate therapy tasks and custody records. Create a care program enrollee record for an advanced therapy to automatically create tasks, custody items, custody chain entries, and electronic signature records.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d206125e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d206125e66 ">To access the Advanced Therapy Management app:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d206125e66 ">Health Cloud Advanced Therapy Orchestration permission set</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note

The Advanced Therapy Management (ATM) Orchestration can be triggered automatically only when a new Care Program Enrollee record is created. Orchestration execution for existing enrollees with records created before the introduction of orchestration logic isn’t supported out of the box. The framework logic is such that the orchestration lifecycle is anchored to the creation context of an enrollee and its corresponding flow interview.

To trigger orchestration logic for existing enrollees, consider a custom solution that stores the orchestration instance ID in custom fields and uses Flow Orchestration Events based on business triggers, such as task completion. This approach ensures safe orchestration continuation without changing the internal system field.

1. From the App Launcher, find and select Care Program Enrollees.
2. To create a care program enrollee record, click **New**.
3. Add a name.
4. Select a care program with its Category field set to **Advanced Therapy**.
5. Select an account, lead, or user to represent the care program enrollee.
6. In Enrollment Location, select the service territory where an advanced therapy care program is executed.
7. Save your changes.
8. View the stages, steps, and therapy tasks generated on the care program enrollee record page. [Perform the therapy tasks assigned to you.](https://help.salesforce.com/s/articleView?id=ind.advanced_therapy_management_view_and_complete_therapy_tasks.htm&type=5&language=en_US)
9. From the App Launcher, find and select **Custody Items**.
10. View the record created by the latest therapy orchestration run.
11. From App Launcher, find and select **Custody Chain Entries**.
12. View the record created by the latest therapy orchestration run.