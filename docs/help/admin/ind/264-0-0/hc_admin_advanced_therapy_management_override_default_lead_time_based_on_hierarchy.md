---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cecd2ddec042dbd91d3e506da09b8849d4943f77a12dcb504d462fd551948316
title: Override Default Lead Time Based on Hierarchy
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_advanced_therapy_management_override_default_lead_time_based_on_hierarchy.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_advanced_therapy_management_override_default_lead_time_based_on_hierarchy.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1a0b43326bdca140089f3bfdaa4d3f52298c1b3a4d09c937a85022484ea66952
description: The time required to complete a therapy can differ based on geographical region, service territory, or the therapy stage or step. Accommodate these differences in lead time by overriding the default lead time of a work type step.
products:
  - Life Sciences
release: "264"
---
# Override Default Lead Time Based on Hierarchy

The time required to complete a therapy can differ based on geographical region, service territory, or the therapy stage or step. Accommodate these differences in lead time by overriding the default lead time of a work type step.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d67963e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d67963e66 ">To access the Advanced Therapy Management app:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d67963e66 ">Health Cloud Advanced Therapy Orchestration permission set</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d67963e66 ">To override the default lead time of a work type step:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d67963e66 ">Multi-Step Scheduling permission set</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d67963e66 ">To update decision tables:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d67963e66 ">Health Cloud Starter permission set</td>

          </tr>
        </tbody>
      </table>

Appointment slots are calculated based on the lead time of work procedure steps, that is, the time taken to complete a therapy stage, such as Apheresis. This lead time is calculated by adding the lead time of individual work type steps that make up a work procedure step. You can set up a default lead time for each work type step. However, lead time for a work type step can vary based on different conditions. For example, the time taken to complete the Identity Verification step (work type step) takes 2 days in New York, but 1 day in San Francisco. To account for variations in lead time according to certain conditions, override a work type step’s lead time using a Work Type Step Lead Time Override record.

Set a combination of conditions, such as work procedure, work type, work type step, country, and service territory, and assign a priority to the combination. When the treatment center coordinator searches for slots, the Calculate Work Procedure Step Lead Time Using Work Type Steps flow computes the total lead time of a work procedure step by invoking the Work Type Step Lead Time Override decision table. This decision table references the override logic you set up in the Work Type Step Lead Time Override record, and considers the override logic with the highest priority.

If no override logic is configured, the flow considers the default lead time.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note The logic for the work type step’s lead time override considers the record with the highest priority, in descending order. So, a Work Type Step Lead Time Override record with priority number 9 is considered over another record with priority number 8.

Lead time override and service territory prioritization rules are used together for finding the most appropriate slots. If the total calculated lead time for the set of child service territories (where work type steps are held) with the highest prioritization rule is less than the work procedure step lead time configured, the slot formation logic considers total lead time calculated using work type steps.

If the total calculated lead time for a prioritized set of child service territories (work type steps) is more than the work procedure step lead time configured, the slot formation logic doesn’t consider any slots for that combination of child service territories, and instead searches for the service territory prioritization rule with a lower priority.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note Make sure you activate Advanced Scheduling settings and generate decision tables for lead time override.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_important.png)

Important To send email from Salesforce, Life Sciences Emails requires domain-level and user-level email verification. Email delivery fails if either the user's email address or the email-sending domain is unverified. See Requirements to Send Email from Salesforce.

1. From Setup, in the Quick Find box, enter Decision Tables, and then click **Decision Tables**. Click **Enable**.
2. Click the dropdown next to the Work Type Step Lead Time Override decision table, and then click **Activate**.
3. From the App Launcher, find and select **Work Type Step Lead Time Override**, and click **New**.
4. Add the conditions for an override.
    1. Select a work type.
    2. Select a work procedure.
    3. Select a service territory.
    4. Select a work type step.
    5. Assign a priority to the combination of conditions.
    6. Select the country in which the conditions are applicable.
    7. Add the lead time for the work type step. The default lead time is in days. You can change the lead time unit in the Work Procedure record.
        
        ![A new work type step override record with a priority assigned to the combination of work type, work procedure, service territory, work type step, and its lead time.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/life_sciences/images/atm_lead_time_override.png)
    8. Save your changes.