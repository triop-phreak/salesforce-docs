---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5f7d1d1aebbe585b535a99a189cfe9eb9bb3c706bb856a286add37e9c3dc9f6a
title: Enroll Care Plan Participants in Benefit Sessions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/prog_case_mgmt_care_plans_enroll_participants.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.prog_case_mgmt_care_plans_enroll_participants.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b179081af50726f928ec7224a3d5e27844b9c1818c79375fc180631c1cf44223
description: Add care plan participants to benefit sessions according to the participants’ availability and preferences by editing the care plan, or by using the Benefit Disbursements component on the care plan record.
products:
  - Industry Solutions
  - Education
  - Nonprofit
  - Public Sector
release: "264"
---
# Enroll Care Plan Participants in Benefit Sessions

Add care plan participants to benefit sessions according to the participants’ availability and preferences by editing the care plan, or by using the Benefit Disbursements component on the care plan record.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Education Cloud, Nonprofit Cloud, and Public Sector Solutions. <a href="https://help.salesforce.com/s/articleView?id=ind.prog_case_mgmt_care_plans_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products, editions, and permissions for Care Plans. Then learn about how your product handles permissions and how to assign them.">View edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d19760e61">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d19760e61 ">To access care plans:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d19760e61 ">
              <p>Care Plans Access permission set</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Education Cloud Full Access permission set</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d19760e61 ">To access benefits, benefit types, benefit schedules, benefit sessions, and recurrence
              schedules:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d19760e61 ">
              <p>Advanced Program Management permission set</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Education Cloud Full Access permission set</p>
            </td>

          </tr>
        </tbody>
      </table>

## Enroll a Participant by Editing a Care Plan

1. From the App Launcher, find and select **Care Plans**.
2. Select a care plan, and then click **Edit Care Plan**.
3. Click **Next**.
4. Review the benefits in the plan. If needed, add one or more benefits.
5. Click **Next** or **Add**.
6. Select the benefit, and make sure that the care plan participant is enrolled. To enroll a case participant in the benefit, click **Add Enrollee**.
7. Under Disbursed Benefits, click **Enroll**.
8. Select the benefit sessions, and then click **Done**.
    
    ![The Edit Care Plan window](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-program_case_management-264-0-0-production-enus/8f23355f-d41d-40a1-996a-f943fbf3e4d3/program_case_management/images/prog_case_mgmt_care_plan_edit.png)
9. Save your work.

## Enroll a Participant by Using the Benefits Disbursements Component

1. From the App Launcher, find and select **Care Plans**.
2. Select a care plan.
3. On the Benefit Disbursements tab, find the assigned benefit, and then click **Enroll**.
4. Select the sessions, and save your work.

The sessions appear on the Planned tab in the Disbursed Benefits list.

![The enroll button on the Benefits Disbursements Compontent](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-program_case_management-264-0-0-production-enus/8f23355f-d41d-40a1-996a-f943fbf3e4d3/program_case_management/images/prog_case_mgmt_care_plan_benefit_enroll.png)

#### See Also

- [Schedule Benefit Sessions](https://help.salesforce.com/s/articleView?id=ind.prog_case_mgmt_prog_mgmt_benefits_manage_sessions.htm&release=264.0.0&type=5 "A benefit session is an instance or occurrence within a benefit schedule. A schedule can have one or more benefit sessions based on the benefit selected. Benefit schedules are commonly used for activities such as classes and support groups that meet on a regular recurring schedule. For example, you can create a benefit schedule for a 10-week long class on Tuesday night that consists of 10 benefit sessions—one every Tuesday.")
- [Assign Participants to Schedules and Sessions](https://help.salesforce.com/s/articleView?id=ind.prog_case_mgmt_prog_mgmt_benefits_manage_participants.htm&release=264.0.0&type=5 "Add participants to all benefit sessions in a schedule, or to selected sessions. To identify the participants added to a benefit schedule and to plan logistics for the schedule, use the list of benefit schedule assignment records. The list also helps you distinguish scheduled participants from the participants added to a benefit session.")
- [Attendance and Benefit Disbursement Tracking](https://help.salesforce.com/s/articleView?id=ind.prog_case_mgmt_prog_mgmt_benefits_tracking.htm&release=264.0.0&type=5 "Track attendance and the benefits delivered to participants to know what services were delivered. Also track walk-in, anonymous, or program enrollee benefit disbursements in bulk. Enter this information in Salesforce so that you can report and analyze session attendance. Use this information to determine the participants' engagement and identify trends, adjust upcoming sessions, and consider changes for similar benefits.")
- [Manage Benefit Disbursements from Care Plans](https://help.salesforce.com/s/articleView?id=ind.prog_case_mgmt_care_plans_benefit_disbursements.htm&release=264.0.0&type=5 "Use the Benefit Disbursements component to see the status of the benefits assigned to care plan participants.")