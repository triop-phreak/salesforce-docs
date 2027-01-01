---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: adf4b5e0c53cd773152081e96642f580460771ee577d71d6c035b517506ae9b5
title: Create Surveys That Participants Can Complete from the Email Invitation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/task_respond_within_email.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.task_respond_within_email.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9ba8d07e7c33cc32707ee9806b3ca253c1474a36504a33712e437825b0c5876b
description: Create a one-question survey that participants can complete with a single click from within the email invitation.
products:
  - Feedback Management
  - Service Cloud
  - Cross Cloud
release: "264"
---
# Create Surveys That Participants Can Complete from the Email Invitation

Create a one-question survey that participants can complete with a single click from within the email invitation.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small editions"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with the Survey Response Pack, Feedback Management - Starter, and Feedback Management - Growth licenses</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d18195e73">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d18195e73 ">To create surveys with a single question:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d18195e73 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=xcloud.concept_create_send_permission.htm&amp;release=264.0.0&amp;type=5" title="Give your users the user and object permissions they need to create and send surveys.">Permissions to create surveys</a>
              </p>
            </td>

          </tr>
        </tbody>
      </table>

1. Create a survey.
2. Go to the Branding tab and turn on Auto-Progress.
3. Disable the Welcome page.
4. Add a page with a single Net Promoter Score, rating, or score question.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-feedback_management-264-0-0-production-enus/e0b78913-f0ed-4160-a50b-cf8ca3949df3/images/icon_note.png)
    
    Note You can only embed Net Promoter Score, rating, and score questions in an email.
5. Save and activate the survey.

When a participant responds to the survey from within the email invitation, the thank you message opens in a new tab of the participant’s default browser.

If you’re emailing the survey using automated processes like Support Settings or Case Auto-Response Rules, select the question as the email content in Default Settings.