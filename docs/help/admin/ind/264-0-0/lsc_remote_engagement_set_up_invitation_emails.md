---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c42def39d3450c0c353cfbd930934ec80ad593dd4fed231c11ee1866a73aa742
title: Set Up Invitation Emails for Remote Engagement
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_remote_engagement_set_up_invitation_emails.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_remote_engagement_set_up_invitation_emails.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c1483c4b6f9e2f4a0e312236c4b39db72e26ee94fd67991b18683e51487499a0
description: Set up email templates to send invitation emails to attendees automatically when field users create planned visits. Send follow-up emails notifying attendees of any changes to the visit.
products:
  - Life Sciences
release: "264"
---
# Set Up Invitation Emails for Remote Engagement

Set up email templates to send invitation emails to attendees automatically when field users create planned visits. Send follow-up emails notifying attendees of any changes to the visit.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d163524e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d163524e68 ">To create, edit, and delete email templates:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d163524e68 ">Life Sciences Commercial Admin permission set</td>

          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_important.png)

Important To send email from Salesforce, Life Sciences Emails requires domain-level and user-level email verification. Email delivery fails if either the user's email address or the email-sending domain is unverified. See [Requirements to Send Email from Salesforce](https://help.salesforce.com/s/articleView?id=xcloud.security_email_verification_requirements.htm&language=en_US).

Life Sciences Customer Engagement sends remote engagement invitation emails automatically when users create, update, or cancel a planned visit. Standard Life Sciences emails wait in the queue until the next scheduled Send Email job runs.

Each invitation goes to the email address marked as primary in the attendee's contact point email records. If there's no primary email, the invitation goes to the email with the lowest preference rank value. If neither field is set on the contact point email record has either field set, the recipient address can vary. To make sure that invitations go to the correct address, set the Is Primary field or the Preference Rank field.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note Invitation emails fail if your setup is incomplete. Errors occur when you don't set required fields, align email templates to your users' territories, or create templates for all three automated email invitation action types. When you use Twilio, your users see an error on the desktop site. In the mobile app, the sync fails, and the error appears in the Admin Console. When you use Microsoft Teams, the error appears in the Admin Console's error log.

## Turn On the RSVP Email Address

Make sure that your org uses the Life Sciences RSVP email address so that recipients can respond to invitation emails.

When you attach iCalendar files to email templates, the email invitations use the Life Sciences email address for RSVPs. After recipients accept or reject invitations, responses are sent to the RSVP address, and the response status is updated on the related Life Sciences Email records.

1. From Setup, in the Quick Find box, search for and select **Life Sciences for Customer Engagement Setup**.
2. Verify that the RSVP email address is turned on.

## Create an Email Template ZIP File

Create a ZIP file for your invitation email template. In the email body, you can add variables to include information about the video call.

1. [Create an email template ZIP file](https://help.salesforce.com/s/articleView?id=ind.lsc_email_template_reference.htm&release=264.0.0&type=5 "Create predefined email templates with dynamic variables, rich text, content fragments, and advanced queries so that field users can send personalized emails to healthcare professionals (HCPs). In the email template ZIP file, include structured layouts, images, text, fragments, and attachments. Then, admins can upload the ZIP files to Life Sciences Customer Engagement and create email templates.").
2. In the email body, add variables to include information about the video call, such as:
    
    - Invitation URL: `{{remotesession.url}}`
    - Phone access number: `{{remotesession.phoneNumbersForEmail}}`
3. If needed, include the phone access number in the iCalendar description by using the `{{remotesession.phoneNumbersForICS}}` variable.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_example.png)

Example Here's an example invitation email template that includes the video call URL and phone number.

```java
Dear {{recipient.firstname}} {{recipient.lastname}},

     {{sender.name}} scheduled a call with you on {{visit.PlannedVisitStartTime}}.

     You can access it using the link: {{remotesession.url}}

     Alternatively, you can dial in to the call: {{remotesession.phoneNumbersForEmail}}.
     Thank you,
     {{sender.name}}
    
```

## Upload and Configure an Email Template

Upload the email template ZIP file and configure it for remote engagement invitations.

Follow these steps to create an invitation email for the Create automated email invitation action type. Then, create the templates for the Update and Delete automated email invitation action types.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note Each territory requires separate email templates for each of the three automated email invitation action types: Create, Update, and Cancel.

1. From the App Launcher, find and select **Life Sciences Commercial**, and then select **Admin Console**.
2. Select **Email**, and then select **Email Templates**.
3. Select **New Email Template**.
4. Upload the ZIP file for the email template that you created.
5. Enter these values.
    
    While most of these fields are required for invitation emails to send correctly, most aren't required on the email template itself.
    
      
    | Field | Value | Required for Remote Engagement |
    | --- | --- | --- |
    | Email Subject | Enter the subject of the email. | Yes |
    | Email Template Name | Enter the email template's name. | Yes |
    | Start Date | Select the first day that sales reps can use the template. | Yes |
    | End Date | Select the last day that sales reps can use the template. | Yes |
    | Automated Email Invitation Context | Provider Visit | Yes |
    | Automated Email Invitation Action | Create | Yes |
    | Default template for automated emails | Selected | Yes |
    | Attach iCalendar file | Selected | Yes |
    | iCalendar Description | Enter a description to include in the iCalendar attachment. | No |
6. Select **Upload and Save**.
7. In the list view, select the template you created, and then select **Edit**.
8. Align the email template to the territories of the users associated with the template.
9. Save and activate the template.
10. Similarly, follow these steps to create two more templates for the **Update** and **Cancel** automated email invitation action types.
    
    In the Automated Email Invitation Action field, select the appropriate action type.

#### See Also

- [Upload and Create Email Templates](https://help.salesforce.com/s/articleView?id=ind.lsc_email_templates_upload_create.htm&release=264.0.0&type=5 "Upload ZIP files to create email templates that help field users draft emails faster.")