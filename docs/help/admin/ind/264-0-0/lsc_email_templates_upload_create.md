---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b140a60c2a4dbc058cec75202943eea952c111e1f410502f0a227fad83afec97
title: Upload and Create Email Templates
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_email_templates_upload_create.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_email_templates_upload_create.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 50e35fe9dc37ac2330b909ccf99a7ac9dba83eedaf7126078aa423723ea6dd40
description: Upload ZIP files to create email templates that help field users draft emails faster.
products:
  - Life Sciences
release: "264"
---
# Upload and Create Email Templates

Upload ZIP files to create email templates that help field users draft emails faster.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d110864e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d110864e66 ">To upload and create email templates:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d110864e66 ">Life Sciences Commercial Admin permission set</td>

          </tr>
        </tbody>
      </table>

Before you upload email templates, [create the email template ZIP files](https://help.salesforce.com/s/articleView?id=ind.lsc_email_template_reference.htm&release=264.0.0&type=5 "Create predefined email templates with dynamic variables, rich text, content fragments, and advanced queries so that field users can send personalized emails to healthcare professionals (HCPs). In the email template ZIP file, include structured layouts, images, text, fragments, and attachments. Then, admins can upload the ZIP files to Life Sciences Customer Engagement and create email templates."). In each ZIP file, include:

- An index.html file for each supported language
- A thumbnail.jpg file
- (Optional) An attachments folder with attachments in supported formats (documents, images, audio, video, and archives) and required attachments marked with a `required__` prefix
- (Optional) A fragments folder with individual fragments, which are HTML content blocks that users can combine in the email body text to customize the email

You upload email templates from the Admin Console. To automate your processes or to upload email templates from external systems, you can also use the [content management REST API resources](https://developer.salesforce.com/docs/atlas.en-us.life_sciences_dev_guide.meta/life_sciences_dev_guide/life_sciences_content_management_intro.htm).

1. From the App Launcher, find and select **Admin Console**, and then select **Email**.
2. Select **Email Templates**, and then click **New**.
3. Upload the email template ZIP file.
4. Enter general information for the email template, such as:
    
    - Email subject
    - Template name
    - Start and end dates
5. If needed, enter more details about the email template.
    - The type of email address to use as the email sender and for replies
    - The topics to categorize the template under, so sales reps can find it when they search or filter
    - The product to apply so the template shows up when sales reps send an email related to that product
    - The survey to include in emails sent from the template
    - Whether sales reps can edit the email content
    - The email addresses to include in the BCC list by default
    - Whether sales reps can share presentations as unique links in the email content
6. For templates with predefined subject options, select **Edit subject line** to let field users enter their own subject using the Other option in the subject dropdown.
    
    Also turn on **Edit subject before sending** in Email Settings. See [Email Subject Options for Sales Reps](https://help.salesforce.com/s/articleView?id=ind.lsc_email_settings_subject_options.htm&release=264.0.0&type=5 "Your email template ZIP files determine which predefined subjects your field users can select. Two settings control whether they can enter their own subject.").
7. If the ZIP file includes index.html files for multiple languages, select the languages to use for this template.
8. Set up the email template for automated use cases or for remote sessions. For more information, see [Set Up Invitation Emails for Remote Engagement](https://help.salesforce.com/s/articleView?id=ind.lsc_remote_engagement_set_up_invitation_emails.htm&release=264.0.0&type=5 "Set up email templates to send invitation emails to attendees automatically when field users create planned visits. Send follow-up emails notifying attendees of any changes to the visit.").
    1. In the Automated Email Invitation Context field, select the type of visit to use this email template for.
    2. In the Automated Email Invitation Action field, select the visit action that triggers Salesforce to send an email automatically.
    3. To use this template as the default template for emails sent automatically for this context and action, select **Template for automated emails**.
    4. To generate and attach iCalendar invitations to emails sent from the template, select **Attach iCalendar file**.
    5. In the iCalendar Invitation field, enter the information to include in the iCalendar attachment.
9. Manage subscriptions and consent for the template.
    1. In the Communication Subscription field, select the communication subscription record that stores opt-in and opt-out preferences for email communications.
    2. To use this template to send a customized email when consent is captured, select **Template for consent acknowledgment**.
        
        This template isn’t visible to users.
    3. To ignore email consent preferences for this template and send emails to recipients who haven’t subscribed, select **Ignore opt-out preferences**.
10. Save your changes.
11. To make the template available to users, activate the template.

After you upload and activate your email template, edit it or deactivate it so that it’s no longer available for use. Share the template’s fragments with field users so they can customize email content.

#### See Also

- [Manage, Share, and Track Email Fragments](https://help.salesforce.com/s/articleView?id=ind.lsc_email_manage_fragments.htm&release=264.0.0&type=5 "Fragments are reusable HTML content blocks that sales reps can insert into the body of an email template to customize email content. For example, a fragment can contain a preapproved product blurb, such as key benefits or usage instructions. Users with access to that fragment can insert it into emails, and you can track which fragments are included in each sent email.")