---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c3655b6d9659f5c8a327872e2818072bab6b7d4d2d3229dccf24b7772d3e9064
title: Get Your Org Ready for Emails
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_email_get_ready.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_email_get_ready.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 17481c2dfeec57a708593653757a7b08f2bc3e77c161648bfaed54db6ee60264
description: Before you get started with email administration, complete a few tasks to prepare your org for email features.
products:
  - Life Sciences
release: "264"
---
# Get Your Org Ready for Emails

Before you get started with email administration, complete a few tasks to prepare your org for email features.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d29805e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d29805e66 ">To set up Life Sciences Customer Engagement data:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d29805e66 ">Life Sciences Commercial Admin permission set</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d29805e66 ">To update page layouts and add picklist values:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d29805e66 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_important.png)

Important To send email from Salesforce, Life Sciences Emails requires domain-level and user-level email verification. Email delivery fails if either the user's email address or the email-sending domain is unverified. See [Requirements to Send Email from Salesforce](https://help.salesforce.com/s/articleView?id=xcloud.security_email_verification_requirements.htm&language=en_US).

## Set Up Email Features

Enable email functionality and control how admins and users can work with emails.

1. Make sure that your org uses the Life Sciences RSVP email address.
    1. From Setup, in the Quick Find box, search for and select **Life Sciences for Customer Engagement Setup**.
    2. Verify that the RSVP email address is turned on.
2. To enable admins to upload email templates by using the content management Connect API, make sure that admin users have the System Administrator profile or a profile that's cloned from it. Or, [enable field level security](https://help.salesforce.com/s/articleView?id=platform.users_fields_fls.htm&language=en_US) for the correct profiles on all fields on these objects.
    
    - LifeSciEmailTemplate
    - LifeSciEmailTmplSnapshot
    - LifeSciEmailTmplFragment
    - LifeSciEmailTmplRelaFrgmt
3. To support email functionality, activate the [Life Science Email object trigger handlers](https://help.salesforce.com/s/articleView?id=ind.lsc_trigger_handlers_objects.htm&release=264.0.0&type=5 "Review the names, descriptions, and trigger conditions of the trigger handlers associated with each object.").
    
    - EmailQueueImmediateHandler
    - EmailQueueRecipientHandler
    - EmailQueueSenderHandler
    - EmailAttachmentHandler
    - SyncEmailResponseStatusToObjectHandler
4. To control the content that users can attach to emails, [add a picklist value](https://help.salesforce.com/s/articleView?id=platform.updating_picklists.htm&language=en_US) to this Life Science Email Template field.
    
     
    | Field | Picklist Values |
    | --- | --- |
    | AttachmentObjectType | Add Account as a picklist value so that users can attach account records to emails. |
5. To enable users to sort and filter email templates by theme, [configure topics](https://help.salesforce.com/s/articleView?id=experience.collab_admin_topics.htm&language=en_US) for the Life Science Email Template object.

## Add Email Actions

Set up actions so that users can send emails throughout the desktop site and the Life Sciences Cloud mobile app.

Before you add actions to page layouts, [create account and person account page layouts and record types](https://help.salesforce.com/s/articleView?id=ind.lsc_customer_engagement_account_person_account_page_layout_record_type.htm&release=264.0.0&type=5 "Create a page layout and a record type for the healthcare organization (HCO) and healthcare professional (HCP) records that you create and maintain in Life Sciences Cloud.").

1. To enable users to send emails from account records,[update the page layout](https://help.salesforce.com/s/articleView?id=platform.layouts_customize_ple.htm&language=en_US) for the Account or Person Account objects.
    
    Select the Mobile & Lightning Actions category, and then find the **Send Email** action and add it to the page.
2. To enable users to send emails from the home page, presentations, and so on, [configure Email quick actions](https://help.salesforce.com/s/articleView?id=ind.lsc_quick_action_management.htm&release=264.0.0&type=5 "Quick Actions and Custom Actions are shortcuts that provide fast access to key features in the Life Sciences Cloud mobile app. These actions are available directly from record pages, the home page, and custom components.").
3. Enable users to send emails to multiple accounts at the same time.
    1. Enable [bulk actions on account lists](https://help.salesforce.com/s/articleView?id=ind.lsc_enable_bulk_edit.htm&release=264.0.0&type=5 "Allow users to edit multiple account-related records from the mobile app at once by enabling the bulk edit capability for a specific user profile or for all user profiles in your org.").
    2. [Create a quick action](https://help.salesforce.com/s/articleView?id=ind.lsc_quick_action_management.htm&release=264.0.0&type=5 "Quick Actions and Custom Actions are shortcuts that provide fast access to key features in the Life Sciences Cloud mobile app. These actions are available directly from record pages, the home page, and custom components.") with these values, and assign the action to the correct permission sets and profiles.
        
         
        | Field | Value |
        | --- | --- |
        | Action Name | Email |
        | Location | Search |
        | Object | Account |

## Extend Email Functionality

Set up related features that support emails throughout the desktop site and the Life Sciences Cloud mobile app.

1. To honor communication preferences across different subscription types and channels, set up [Consent Management](https://help.salesforce.com/s/articleView?id=ind.lsc_consent_management.htm&release=264.0.0&type=5 "Capture, synchronize, and honor the communication preferences of healthcare professionals across different subscription topics and channels. Use Consent Management to limit outreach to healthcare professionals who have provided consent and stay compliant with data privacy regulations.").
2. To track sent emails, set up the [Activity Timeline](https://help.salesforce.com/s/articleView?id=ind.lsc_activity_timeline.htm&release=264.0.0&type=5 "The Activity Timeline in Life Sciences Cloud gives you a 360-degree view of all activities for an account. It helps sales representatives, Key Account Managers (KAM), and Medical Science Liaisons (MSLs) visualize past and upcoming interactions with healthcare providers (HCPs) and healthcare organizations (HCOs). Activity Timeline helps you work more effectively by consolidating relevant account activities in one place, enabling better collaboration, informed decision-making, and smarter preengagement planning.") for accounts.