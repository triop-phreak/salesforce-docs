---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: df42d585eae3ce6df9ffbf561d0966db53283b63c6451e45e095f5b7f872ac83
title: Assign Participants to Schedules and Sessions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/prog_case_mgmt_prog_mgmt_benefits_manage_participants.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.prog_case_mgmt_prog_mgmt_benefits_manage_participants.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4650dee92a07bf7a72335612f67e0e91206d63813c5576bdbed557e56e5f9468
description: Add participants to all benefit sessions in a schedule, or to selected sessions. To identify the participants added to a benefit schedule and to plan logistics for the schedule, use the list of benefit schedule assignment records. The list also helps you distinguish scheduled participants from the participants added to a benefit session.
products:
  - Industry Solutions
  - Education
  - Nonprofit
  - Public Sector
release: "264"
---
# Assign Participants to Schedules and Sessions

Add participants to all benefit sessions in a schedule, or to selected sessions. To identify the participants added to a benefit schedule and to plan logistics for the schedule, use the list of benefit schedule assignment records. The list also helps you distinguish scheduled participants from the participants added to a benefit session.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Education Cloud, Nonprofit Cloud, and Public Sector Solutions. <a href="https://help.salesforce.com/s/articleView?id=ind.prog_case_mgmt_prog_mgmt_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Program Management. Then learn about how your product handles permissions and how to assign them.">View edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d15446e61">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d15446e61 ">To add participants to benefit schedules and sessions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d15446e61 ">
              <p>Advanced Program Management permission set</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Education Cloud Full Access permission set</p>
            </td>

          </tr>
        </tbody>
      </table>

## Add Participants to a Benefit Schedule

When you add participants to a benefit schedule, they’re automatically added to all benefit sessions in the schedule.

After you add participants, Salesforce creates these records for each participant:

- Benefit assignment, if it doesn't exist.
- Program enrollment, if it doesn't exist.
- Benefit disbursement, one for each session.
- Benefit schedule assignment.

To add participants to a benefit schedule:

1. From the App Launcher, find and select **Benefit Schedules**.
2. Select a benefit schedule, and then click **Add Participants**.
3. In Choose Participants from, select **Accounts**, **Contacts**, or **Program Enrollments**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-program_case_management-264-0-0-production-enus/8f23355f-d41d-40a1-996a-f943fbf3e4d3/images/icon_note.png)
    
    Note You can select participants from only active program enrollments. To change this, go to Program and Benefit Management Settings in Setup. Then turn on **Allow benefit assignments with inactive program enrollments**.
4. Search for and select a participant, or select a participant from the list.
5. Save your changes.

## Add Participants to a Benefit Session

You can add participants to a single benefit session and track their attendance.

1. From the App Launcher, find and select **Benefit Sessions**.
2. Select a benefit session, and then click **Add Participants**.
3. In Choose Participants from, select **Accounts**, **Contacts**, or **Program Enrollments**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-program_case_management-264-0-0-production-enus/8f23355f-d41d-40a1-996a-f943fbf3e4d3/images/icon_note.png)
    
    Note You can select participants from only active program enrollments. To change this, go to Program and Benefit Management Settings in Setup. Then turn on **Allow benefit assignments with inactive program enrollments**.
4. Search for and select a participant, or select a participant from the list.
5. Save your changes.

## Remove Participants from Benefit Schedules or Sessions

Accommodate schedule changes by removing participants from a single session or from all upcoming sessions in a schedule.

1. From the App Launcher, find and select **Benefit Sessions**.
2. Select the benefit session, and then click **Remove Participants**.
3. Search for and select a participant by name, or select participants from the list.
4. Select **Remove from this session** or **Remove from this and following sessions**.
    
    You can remove participants who have a status of Enrolled and if the session isn't complete. Removing people from a session updates the end date time on the participant’s benefit schedule assignment records.
5. Click **Remove**.