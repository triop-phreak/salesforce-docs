---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f9a61a9de90b3dfcc97a4b6c7f6284f0d4b9729175e8631514e24c14708627fd
title: Add the Survey Invitations and Responses Related List to Object Record Pages
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/task_add_survey_subject_related_list.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.task_add_survey_subject_related_list.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 43dbbf346c115d682ff93182912c148a149ff3f19891ec58945b296bb93d3497
description: Use the Survey Invitations and Responses related list to view the survey invitations and responses related to an object’s records. You can add the related list to the record detail pages of any object that Survey Subjects supports.
products:
  - Feedback Management
  - Service Cloud
  - Cross Cloud
release: "264"
---
# Add the Survey Invitations and Responses Related List to Object Record Pages

Use the Survey Invitations and Responses related list to view the survey invitations and responses related to an object’s records. You can add the related list to the record detail pages of any object that Survey Subjects supports.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small editions"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with the Survey Response Pack, Feedback Management - Starter, and Feedback Management - Growth licenses</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d22188e73">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d22188e73 ">To add a related list:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d22188e73 "> System Administrator profile</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in Object Manager, select the object to which you want to add the related list.
2. Click **Page Layouts** and select the page layout that you want to add the related list to.
3. In the Layout panel, click **Related Lists**.
4. Drag the **Survey Invitations and Responses** related list onto the page layout.
5. Click ![Related List Properties icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-feedback_management-264-0-0-production-enus/e0b78913-f0ed-4160-a50b-cf8ca3949df3/feedback_management/images/related_list_properties.png) for the Survey Invitations and Responses related list.
6. In the Related List Properties dialog box, select the fields to display in the related list and the order in which the fields appear. To see survey invitation and survey response fields in the Related List Properties dialog box, the survey invitation and survey response records must be related to the survey subject records.
7. Click **OK**, and save your changes.
    
    If you use Support Settings or Case Auto-Response Rules to email survey invitations, survey invitations are related to the case records. You can view the survey invitations after you add the related list to Case object’s page layout. You can use the related list to track invitations that a process emails. The invitation is related to the record that triggers the email.

To view responses from a participant, click ![quick action](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-feedback_management-264-0-0-production-enus/e0b78913-f0ed-4160-a50b-cf8ca3949df3/feedback_management/images/surveys_list_page_dropdown_menu_icon.png) in a related list row, and select **View Responses**. You can't view the responses if an invitation receives more than one response.