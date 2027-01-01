---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d83a87bfb6d4524eb5cc6f6eb2fdc04d760646a176ffb5fdb36e35ad97a6cb40
title: Create a Custom Report Type to View Survey Scores
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/task_create_survey_custom_report_type_questions.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.task_create_survey_custom_report_type_questions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3da7d4d3216129c1f543e3d02ef9faabfb26441440a8ad2501fa715987be60a5
description: Create a custom report type based on survey question scores so that you can analyze the responses for every type of question except for short text and long text questions. View the responses in custom reports and dashboards for surveys or survey invitations.
products:
  - Feedback Management
  - Service Cloud
  - Cross Cloud
release: "264"
---
# Create a Custom Report Type to View Survey Scores

Create a custom report type based on survey question scores so that you can analyze the responses for every type of question except for short text and long text questions. View the responses in custom reports and dashboards for surveys or survey invitations.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small editions"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with the Survey Response Pack, Feedback Management - Starter, and Feedback Management - Growth licenses</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d15252e73">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d15252e73 ">To create a custom report type:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d15252e73 ">Manage Custom Report Types</td>

          </tr>
        </tbody>
      </table>

1. In Setup, enter Report Types in the Quick Find box, and then select **Report Types**.
2. If prompted, click **Continue**.
3. Click **New Custom Report Type**.
4. For primary object, select **Survey Question Scores**.
5. Enter the identification and deployment settings and then click Next.
6. Save your work.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-feedback_management-264-0-0-production-enus/e0b78913-f0ed-4160-a50b-cf8ca3949df3/images/icon_example.png)

Example

Here are some dashboard components that show responses to ranking and scoring questions.

![Representation of a dashboard containing details of a ranking type question's results.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-feedback_management-264-0-0-production-enus/e0b78913-f0ed-4160-a50b-cf8ca3949df3/feedback_management/images/surveys_ranking_dashboard.png)

![Representation of a dashboard containing details of a scoring type question's results.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-feedback_management-264-0-0-production-enus/e0b78913-f0ed-4160-a50b-cf8ca3949df3/feedback_management/images/surveys_scoring_dashboard.png)