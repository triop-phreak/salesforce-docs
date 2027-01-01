---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6a9672b164b4f92fa58c14aad6c982713ff26a7fc7dcf283a0d1d37a94f421f0
title: Configure Email Settings
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_email_settings.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_email_settings.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9d8f5f40510eb2eaef5efacffae35140118489dd1bbfccd55a42de2d18798d08
description: Customize the behavior of email templates and the email queue, and define how field users can use email templates in the field. Optimize email delivery, tracking, and consent management. For granular control, apply settings for the entire org, for certain profiles, or for specific users.
products:
  - Life Sciences
release: "264"
---
# Configure Email Settings

Customize the behavior of email templates and the email queue, and define how field users can use email templates in the field. Optimize email delivery, tracking, and consent management. For granular control, apply settings for the entire org, for certain profiles, or for specific users.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d95494e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d95494e66 ">To adjust email settings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d95494e66 ">Life Sciences Commercial Admin permission set</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Admin Console**.
2. Select **Email**, and then select **Email Settings**.
3. Select how to apply settings.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_tip.png)
    
    Tip Start by applying settings at the org level. Then, customize settings for specific profiles or roles, such as Field Sales Representatives or Medical Science Liaisons. Apply settings at the user level only when it's necessary.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><tbody><tr class=""><th style="vertical-align:top;" headers="d95494e120-option" id="d95494e124">Org Default</th><td style="vertical-align:top;" headers="d95494e120-desc d95494e124">Applies settings for all users unless you make more specific assignments.</td></tr><tr class=""><th style="vertical-align:top;" headers="d95494e120-option" id="d95494e133">Profile</th><td style="vertical-align:top;" headers="d95494e120-desc d95494e133">Applies settings only for the profiles that you select and overrides the org default.</td></tr><tr class=""><th style="vertical-align:top;" headers="d95494e120-option" id="d95494e142">User</th><td style="vertical-align:top;" headers="d95494e120-desc d95494e142">Applies settings only for the user that you select and overrides all other assignments.</td></tr></tbody></table>
4. Under General Settings, configure these settings as needed.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:33.33333333333333%">
              <col style="width:66.66666666666666%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d95494e170">Setting</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d95494e173">Description</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d95494e170 ">Edit subject before sending</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d95494e173 ">Field users can enter their own subject by selecting <strong class="uicontrol">Other</strong> in
                  the subject dropdown. This applies only to templates that also have <strong class="uicontrol">Edit
                    subject line</strong> selected. Field users can select from a list of predefined
                  subjects whether this setting is on or off. See <a href="https://help.salesforce.com/s/articleView?id=ind.lsc_email_settings_subject_options.htm&amp;release=264.0.0&amp;type=5" title="Your email template ZIP files determine which predefined subjects your field users can select. Two settings control whether they can enter their own subject.">Email Subject Options for
                    Sales Reps</a>.</td>

              </tr>
              <tr class="">
                <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d95494e170 ">Add CC recipients</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d95494e173 ">Field users can add colleagues as CC recipients when sending emails.</td>

              </tr>
              <tr class="">
                <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d95494e170 ">Schedule emails to send later</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d95494e173 ">
                  <p>Field users can schedule emails to send at a specific date and time. Scheduled
                    emails still adhere to template availability, start and end dates, and consent
                    settings.</p>
                  <p style="margin-bottom:0;">Salesforce adds all emails to the queue and sets the <strong class="uicontrol">Urgency
                      Type</strong> to Scheduled on the Life Science Email records, whether field users
                    schedule them or send them immediately. Only Life Science Email records for remote
                    engagement invitation emails use the Immediate urgency type, because those emails bypass
                    the email queue.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d95494e170 ">Sort templates by last modified</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d95494e173 ">Sort templates by the Last Modified Date in Life Sciences Cloud for Customer
                  Engagement.</td>

              </tr>
            </tbody>
          </table>
5. Under Delivery Settings, configure these settings as needed.
    
     
    | Setting | Description |
    | --- | --- |
    | Send to healthcare organizations (HCOs) | Field users can send emails directly to an HCO account in addition to individual healthcare professionals (HCPs). |
    | Send unless recipient opted out | Field users can send emails to all addresses that didn't specifically opt out or unsubscribe from a communication subscription. |
    | Show additional addresses when primary contact opts out | If the main contact for an account chooses not to receive emails, field users can see other email addresses linked to that HCO account. |
    | Email Service | Enter the name of the Apex class for a third-party email service. See [Use a Third-Party Email Service.](https://help.salesforce.com/s/articleView?id=ind.lsc_email_use_third_party_service.htm&release=264.0.0&type=5 "The Life Sciences Customer Engagement managed package includes the EmailQueueProcessor Apex interface to integrate with a third-party email service provider and handle email operations. Create an Apex class that implements the EmailQueueProcessor interface.") |
6. Under Language Settings, configure these settings as needed.
    
     
    | Setting | Description |
    | --- | --- |
    | Account Language Filter | Select the field to use to match the account's language to the email template's language. Email templates are filtered automatically to match the HCP or HCO account's preferred language so that recipients receive content in their selected language. |
    | User Language Filter | Select the field to use to filter email templates automatically to match the user's preferred language so it's easier to find relevant templates. |
    | Filter templates by language | Field users can filter templates by language when sending an email. |
7. Under Email Limits, configure these settings as needed.
    
     
    | Setting | Description |
    | --- | --- |
    | Email Send Limit Warning | Show a warning on the Email Queue page when there are this many emails left before the org email sending limit. |
    | Email Batch Size | Enter the number of emails to send in each email queue batch. Configure email queue jobs on the Email Jobs page. See [Schedule Email Jobs](https://help.salesforce.com/s/articleView?id=ind.lsc_email_schedule_jobs.htm&release=264.0.0&type=5 "Email jobs enable efficient and timely large-scale communication with healthcare professionals (HCPs) and healthcare organizations (HCOs). Schedule jobs to send emails at specific times or intervals. Track email status and collect engagement metrics for sent emails."). |
    | Retry Attempts | Enter the number of times to try again when an email fails. |
8. Under Tracking Settings, configure these settings as needed.
    
     
    | Setting | Description |
    | --- | --- |
    | Days to Track Status | Enter the number of days to monitor email and delivery status, such as when emails are opened. |
    | Days to Keep Sent Emails | Enter the number of days to store sent emails. |
    | Days to Check History | Enter the number of days to check sent history to prevent sending duplicate emails to the same account. |
    | Status Tracking Batch Size | Enter the number of emails to process each time the status tracking job runs. |
    | Track email fragment usage | Track which fragments are included in each sent email. A Life Science Email Fragment record is created for each fragment, capturing the exact content and version at send time. Later edits to a fragment don't affect existing tracking records. |
9. Under Consent Settings, configure these settings as needed.
    
     
    | Setting | Description |
    | --- | --- |
    | Turn off Add Email Addresses | Prevent field users from entering email addresses manually when sending emails. Field users can select only existing addresses. |
    | Ignore consent verification | Send emails without checking the account's opt-in status for a channel or topic. |
10. Save your changes.

- **[Email Subject Options](https://help.salesforce.com/s/articleView?id=ind.lsc_email_settings_subject_options.htm&release=264.0.0&type=5)**  
    Your email template ZIP files determine which predefined subjects your field users can select. Two settings control whether they can enter their own subject.