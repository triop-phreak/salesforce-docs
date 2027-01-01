---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2ea2e8849b2663fd31156b729e56d58b69d1b2675b3069596eabe07edc04be8f
title: Specify the Survey Language for External Participants
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/task_unauthenticated_language_choosen.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.task_unauthenticated_language_choosen.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e81d42b4706dfba6a6c6cbea68c6c9cc1f08cd1b5d28507211246d0f7ce73896
description: When participants outside your Salesforce org open a survey invitation, they select the language in which they want to view the survey. However, you can edit the survey invitation link for external participants to ensure that they view the survey in a particular language.
products:
  - Feedback Management
  - Service Cloud
  - Cross Cloud
release: "264"
---
# Specify the Survey Language for External Participants

When participants outside your Salesforce org open a survey invitation, they select the language in which they want to view the survey. However, you can edit the survey invitation link for external participants to ensure that they view the survey in a particular language.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small editions"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with the Survey Response Pack, Feedback Management - Starter, and Feedback Management - Growth licenses</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d26003e73">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d26003e73 ">To personalize a survey:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d26003e73 ">
              <p style="margin-bottom:0;">
                <a href="https://help.salesforce.com/s/articleView?id=xcloud.concept_create_send_permission.htm&amp;release=264.0.0&amp;type=5" title="Give your users the user and object permissions they need to create and send surveys.">Profile that allows the user to create and send
                  surveys</a>
              </p>
            </td>

          </tr>
        </tbody>
      </table>

1. With the survey open in the Survey Builder, click **Send**.
2. To generate the survey invitation link, click **Get Invitation**.
3. Click **Participants Outside Your Company**.
4. If you want external participants to always view the survey in a particular language, append the language code to the end of the invitation link in the format &guestUserLang='<language\_code>'.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-feedback_management-264-0-0-production-enus/e0b78913-f0ed-4160-a50b-cf8ca3949df3/images/icon_note.png)
    
    Note Make sure that the survey is translated in the desired language for participants outside your org.
5. Send the unique survey invitation link to the participants.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-feedback_management-264-0-0-production-enus/e0b78913-f0ed-4160-a50b-cf8ca3949df3/images/icon_example.png)

Example Let's customize a survey invitation for external participants so that they always view the survey in French. The survey invitation link that's generated for all the participants outside your org is: https://samplesurveyinvitation.com/inviationID=testinvitation&surveyname=caseresolved. To make sure that the external participants see the survey in French, add &guestUserLang='fr' to the end of the link so that the link is https://samplesurveyinvitation.com/inviationID=testinvitation&surveyname=caseresolved&guestUserLang='fr'.