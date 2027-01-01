---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0a49eed5ae1d8fb47702f1ece147c4d0df3e2ff9e885c7a094727bac70a323b5
title: Create a Custom Report Type to View Related Record Details
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/task_create_survey_custom_report_type_records.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.task_create_survey_custom_report_type_records.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c60fb10270c118b3db1246004361f854883865707423eef3d2533bf98c081cf7
description: Create a custom report type so that you can generate reports with information about records related to survey invitations and responses.
products:
  - Feedback Management
  - Service Cloud
  - Cross Cloud
release: "264"
---
# Create a Custom Report Type to View Related Record Details

Create a custom report type so that you can generate reports with information about records related to survey invitations and responses.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small editions"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with the Survey Response Pack, Feedback Management - Starter, and Feedback Management - Growth licenses</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d14668e73">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d14668e73 ">To create a custom report type:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d14668e73 ">Manage Custom Report Types</td>

          </tr>
        </tbody>
      </table>

Survey invitations and responses can be related to many different Salesforce objects through the Survey Subjects object, so create a custom report type that's based on any object that Survey Subjects supports, such as Account, Case, or Contact. For example, create a report type based on cases and use it to generate reports that help you analyze customer satisfaction scores when support cases close.

1. In Setup, enter Report Types in the Quick Find box, then click **Report Types**.
2. If prompted, click **Continue**.
3. Click **New Custom Report Type**.
4. For the primary object, select an object supported by survey subjects, such as cases.
5. Enter the identification and deployment settings and then click **Next**.
6. Create a relationship from the primary object, cases, to survey subjects.
7. Create a relationship from survey subjects to survey responses.
8. Create a relationship from survey responses to survey question responses.
9. Save your changes.
    
    The report type contains information about the invitations, responses, and associated records. Now, add the question names to the report.
10. Select your new custom report type and then click **Edit Layout**.
11. From the View menu, select **Survey Question Responses Fields**, and then click **Add fields related via lookup**.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-feedback_management-264-0-0-production-enus/e0b78913-f0ed-4160-a50b-cf8ca3949df3/images/icon_tip.png)
    
    Tip Use the Survey Subject lookup fields to add more information about participants, such as email ID.
12. Click **Question**, and select **Question Name**.
13. Click **OK**.
14. Save your changes.