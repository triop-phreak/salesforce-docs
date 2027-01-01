---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d062b1c85bfc2c4eafcd019905b3dd5fc257b0db6f35708fa78cdcf99949e13c
title: Gather Feedback at the End of a Messaging Session
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/task_distribute_surveys_using_digital_engagement_channels.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.task_distribute_surveys_using_digital_engagement_channels.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b4ef98ed3c576968bb28da0fef279e077d0eb8e756d32aecd3a838433aa37ebb
description: Share survey invitations with a wider audience on WhatsApp and Facebook Messenger, and allow participants to respond on the go by sharing invitation links in an SMS. This feature is available only in standard Messaging channels.
products:
  - Feedback Management
  - Service Cloud
  - Cross Cloud
release: "264"
---
# Gather Feedback at the End of a Messaging Session

Share survey invitations with a wider audience on WhatsApp and Facebook Messenger, and allow participants to respond on the go by sharing invitation links in an SMS. This feature is available only in standard Messaging channels.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small editions"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with the Feedback Management - Starter and Feedback Management - Growth licenses</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d8901e73">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d8901e73 ">To configure a survey invitation for a messaging channel:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d8901e73 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Messaging, and then select **Messaging Settings**.
2. Click the action menu for a standard messaging channel and select **Configure Survey**.
3. In the Survey Invitation Settings section, add a message to send with the invitation and select the survey to send.
    
    ![Configure survey for a digital engagement channel](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-feedback_management-264-0-0-production-enus/e0b78913-f0ed-4160-a50b-cf8ca3949df3/feedback_management/images/234_survey_digital_engagement_channel.png)
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-feedback_management-264-0-0-production-enus/e0b78913-f0ed-4160-a50b-cf8ca3949df3/images/icon_note.png)
    
    Note Salesforce Feedback Management doesn't support translating the invitation message.
4. Save your changes.

At the conclusion of a standard messaging session, Salesforce Feedback Management sends the survey invitation as a separate message. The invitation sent is based on the type of user associated with the messaging session, such as end user contact, case contact, or lead ID. The survey participant is derived from the context of the chat session. A survey subject record is associated with the survey invitation when the messaging session uses any of these objects:

- Case
- Lead
- End User Account
- Opportunity
- End User Contact
- Case Contact
- Messaging Session