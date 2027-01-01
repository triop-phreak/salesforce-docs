---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c3c437a652ca2cf16bf2d056300a5c3225e669b610826894b9c0c7dd2de565ec
title: Schedule a Report for Refresh
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/reports_schedule.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.reports_schedule.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f650695ef5fbafb1de996626d53c6d5c191bc1aa5928a2250d64f4cb287da3b4
description: Schedule a report to run daily, weekly, or monthly. An HTML version of the report can be sent by email to users in your organization.
products:
  - Cross Cloud
release: "264"
---
# Schedule a Report for Refresh

Schedule a report to run daily, weekly, or monthly. An HTML version of the report can be sent by email to users in your organization.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions. Not available to Salesforce Platform users.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enhanced Folder Sharing</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d44694e81">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d44694e81 ">To create, edit, and delete reports:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d44694e81 ">
              <dl>

                <dt style="font-weight:bold;padding-top:.25rem;">Enhanced Folder Sharing</dt>

                <dd style="padding-left:1.5rem;padding-bottom:.5rem;">Schedule Reports</dd>

              </dl>
            </td>

          </tr>
        </tbody>
      </table>

Watch a Demo: [![Watch video demo icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/resources-global/_corporate/images/play_btn.png) Tips for Scheduling Reports (Salesforce Classic)](https://salesforce.vidyard.com/watch/nwimtyjbnNYnMJf7gdtl-g)

1. On the Reports tab, click a report name.
2. Click **Schedule Future Runs** from the **Run Report** dropdown menu.
    
    If you’re creating a report, you’re asked to save the report in a folder before scheduling. If the report folder is shared with a group, you can schedule the report only for the entire group. To schedule the report for an individual group member, share the report folder with that member.
3. On the Schedule Report page, specify a running user who has access to the folder where the report is stored.
    
    The access level of the running user determines what other users, including portal users, see when they receive the scheduled report run results. Not all users can see every field, and it's possible for the running user to see fields that others can't see. When it’s sent, the report indicates which fields the running user can see that can’t be viewed by others. You need the “View All Data” permission to specify a running user other than yourself.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/images/icon_note.png)
    
    Note If the running user becomes inactive, the report doesn’t run. Salesforce sends an email notification to either activate the user, delete the report schedule, or change the running user to an active one. Salesforce sends the notification to users with the “Manage Users,” “Modify All Data,” and “Manage Billing” permissions. If no user has all these user permissions, Salesforce sends the notification to users with the “Manage Users” and “Modify All Data” user permissions.
4. Select an email setting.
    
    | Select | To |
    | --- | --- |
    | To me | Send the report to your email address specified on your user profile. |
    | To me and/or others | Email the report to additional users. |
    
    You can send reports only to email addresses included on Salesforce user records. When portal users receive emailed reports, they see the same data as the running user set in the report schedule. If you have information you’d rather not share, schedule the report to run with a portal user as the running user.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/images/icon_note.png)
    
    Note Portal users receive report and dashboard refresh email notifications when the Allow Reports and Dashboards to Be Sent to Portal Users option is enabled.
5. Set the frequency, duration, and time for running the report:
    
    - In the Frequency field, select Daily, Weekly, or Monthly and then refine the frequency criteria.
    - Using the Start and End fields, specify the dates during which you want to schedule the report. To enter the current date, click the link showing the date.
    - Next to Preferred Start Time, click **Find available options** to choose a start time.
    
    Your preferred start time isn’t available if other users have already selected that time to schedule a report.
6. Click **Save Report Schedule**. You can choose:
    
    | Choose | To |
    | --- | --- |
    | **Save report modifications with this schedule** | Save both the report schedule and changes you made to the report. |
    | **Discard report modifications** | Save the schedule only. Changes you made to the report are discarded. |

Report recipients can click the report name in emailed reports to log in to Salesforce and view the report directly.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/images/icon_example.png)

Example

A report is scheduled to run every Friday at midnight, and its results are emailed to a selected group and user.

1. All users, including portal users, viewing the scheduled report see the report data that Sales Director Chet’s access level allows.
2. Report run results are set to be emailed to a public user group calledAll Internal Users and the admin user. You can only send emails to users and groups with access to the report folders. The Search dropdown displays all available categories based on your search criteria in the Running User field.
3. The report is scheduled to run every Friday.
4. The report run is scheduled to start on the current date.
5. The schedule is saved without saving prior changes made to the report.

#### See Also

- [Manage a Report’s Schedule](https://help.salesforce.com/s/articleView?id=analytics.reports_schedule_manage.htm&release=264.0.0&type=5 "Create, change, view, or delete a scheduled report from the Schedule Report page.")