---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1f5b55f0472236a6eaa219337b6452cdf8a387a2cecad59a099497ae4ef24c18
title: Schedule Benefit Sessions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/prog_case_mgmt_prog_mgmt_benefits_manage_sessions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.prog_case_mgmt_prog_mgmt_benefits_manage_sessions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 35b25f66732cff0bcf8bf7169b59b6f7e259cabf9720eaaa96798d4462c3b7a0
description: A benefit session is an instance or occurrence within a benefit schedule. A schedule can have one or more benefit sessions based on the benefit selected. Benefit schedules are commonly used for activities such as classes and support groups that meet on a regular recurring schedule. For example, you can create a benefit schedule for a 10-week long class on Tuesday night that consists of 10 benefit sessions—one every Tuesday.
products:
  - Industry Solutions
  - Education
  - Nonprofit
  - Public Sector
release: "264"
---
# Schedule Benefit Sessions

A benefit session is an instance or occurrence within a benefit schedule. A schedule can have one or more benefit sessions based on the benefit selected. Benefit schedules are commonly used for activities such as classes and support groups that meet on a regular recurring schedule. For example, you can create a benefit schedule for a 10-week long class on Tuesday night that consists of 10 benefit sessions—one every Tuesday.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Education Cloud, Nonprofit Cloud, and Public Sector Solutions. <a href="https://help.salesforce.com/s/articleView?id=ind.prog_case_mgmt_prog_mgmt_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Program Management. Then learn about how your product handles permissions and how to assign them.">View edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d13320e61">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d13320e61 ">To schedule benefit sessions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d13320e61 ">
              <p>Advanced Program Management permission set</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Education Cloud Full Access permission set</p>
            </td>

          </tr>
        </tbody>
      </table>

Before you schedule benefit sessions, take these points into consideration.

- To avoid errors, don’t remove the Enrolled value from the Status picklist on the Benefit Disbursement object.
- Salesforce creates a benefit session for every occurrence in the benefit schedule with a status of Scheduled. These records can't be updated due to their Scheduled status.
- The Benefit Schedule record can't be changed if the status is set to Scheduled. To change the schedule, delete all of the benefit sessions first. You can't modify the schedule if there's a benefit session scheduled.

## Schedule One-Time or Recurring Sessions

Create benefit schedules by using a guided flow. Here’s how you can schedule a weekly parenting class.

1. In the Program Management app navigation menu, select **Benefits**.
2. Click the name of the benefit that you want to schedule.
3. Click **New Benefit Schedule**.
4. Enter a name for the benefit schedule.
    
    For example, Wed Night Parenting Class.
5. Enter a benefit quantity.
    
    This is the default quantity of the benefit delivered in a single session.
    
    For example, if your parenting class is 2 hours long, the default quantity is 2. Enter the default quantity now to save time when you take attendance later.
6. Enter the date of the first benefit session in the schedule.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-program_case_management-264-0-0-production-enus/8f23355f-d41d-40a1-996a-f943fbf3e4d3/images/icon_note.png)
    
    Note When the first session date doesn’t match the day of the week, the schedule starts on the first day of the week that’s after the first session date.
7. Select the session start time and session end time.
8. Select the session recurrence frequency, days of the week, and when the benefit schedule ends. Here are a few examples.
    
    - To schedule a single Wednesday session: In Session Recurrence Frequency, select **Weekly**. In Days of Week, select **Wednesday**. Select **After**, and in Number of Sessions, enter 1. Alternatively, select **On**, and then in **Last Session Date** enter the date of your last session.
    - To schedule 20 sessions that repeat daily on weekdays: Select **Weekly** as the session recurrence frequency. In Days of Week, select **Monday**, **Tuesday**, **Wednesday**, **Thursday**, and **Friday**. Select **After**, and enter 20 as the number of sessions. Alternatively, select **On**, and then in **Last Session Date** enter the date of your last session.
    - To schedule four sessions that repeat weekly on Mondays: Select **Weekly** as the session recurrence frequency. In Days of Week, select **Monday**. Select **After**, and enter 4 as the number of sessions. Alternatively, select **On**, and then in **Last Session Date** enter the date of your last session.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-program_case_management-264-0-0-production-enus/8f23355f-d41d-40a1-996a-f943fbf3e4d3/images/icon_note.png)
    
    Note Benefit schedules created after the Winter '26 release have dates that are formatted according to your locale. For example, if your locale is Australia, your benefit schedule dates are formatted as D/M/YY.
9. If needed, enter the maximum participant count.
10. Click **Next**.
11. Review the schedule, and save your changes.
    
    Salesforce creates a benefit session for every occurrence in the benefit schedule with a status of Scheduled. These records can't be updated due to their Scheduled status.

## Schedule Irregular or Infrequent Benefit Sessions

Schedule infrequent or irregular benefit sessions by creating a benefit schedule and then adding benefit sessions. Use this approach for sessions that aren’t on a regular cadence. For example, a caregiver's counseling benefit is scheduled according to the availability of the support group leaders, so schedule each benefit session separately.

1. In the Program Management app navigation menu, select **Benefits**.
2. Click the name of the benefit that you want to schedule.
3. On the Benefit Schedules related list, click **New**.
4. Enter a name for the schedule.
5. Enter the default benefit quantity for the benefit session.
6. Select the first session start and end dates and the times.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-program_case_management-264-0-0-production-enus/8f23355f-d41d-40a1-996a-f943fbf3e4d3/images/icon_note.png)
    
    Note Benefit schedules created after the Winter '26 release have dates that are formatted according to your locale. For example, if your locale is Australia, your benefit schedule dates are formatted as D/M/YY.
7. Save your changes.
8. Go to the Benefit Sessions related list, and click **New**.
9. Enter a name for the benefit session.
10. Select the start and end dates and the times.
11. Select **Scheduled** as the status.
12. Save your changes.