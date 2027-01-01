---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f6416a96331e8b53d955fa9628da47a3028521a8d0fd00373efb89d7afaf91ac
title: Customize Email Sent from Experience Cloud Sites
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/networks_customize_email.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.networks_customize_email.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8acfe9018125794001c01a35687862b6a89ea0922c904f0f8908946b1d6a30a1
description: You can customize email sender information and Chatter email branding. You can also customize email templates, such as templates for welcoming new members and resetting members’ passwords. Decide how Salesforce sends emails for users with unverified email domains, and customize email templates in the user interface.
products:
  - Experiences
release: "264"
---
# Customize Email Sent from Experience Cloud Sites

You can customize email sender information and Chatter email branding. You can also customize email templates, such as templates for welcoming new members and resetting members’ passwords. Decide how Salesforce sends emails for users with unverified email domains, and customize email templates in the user interface.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d91655e72">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d91655e72 ">To customize or publish an Experience Cloud site:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d91655e72 ">
              <ul>
                <li>Create and Set Up Experiences AND View Setup and Configuration AND be a member
                  of the site<p>OR</p>
                </li>

                <li>View Setup and Configuration AND be a member of the site AND have appropriate
                  <a href="https://help.salesforce.com/s/articleView?id=experience.networks_access_control_overview.htm&amp;language=en_US" target="_blank">role-based site access</a>
                </li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_important.png)

Important System-generated emails from an unverified email-sending domain aren’t delivered, even if the From email address is verified. See [Requirements to Send Email from Salesforce](https://help.salesforce.com/s/articleView?id=xcloud.security_email_verification_requirements.htm&type=5&language=en_US).

1. From Setup, in the Quick Find box, enter All Sites, and then select **All Sites**. Next to your Experience Cloud site, click **Workspaces**.
2. Click **Administration**, and then select **Emails**.
3. Enter custom values for the email sender’s name and address to replace the default values.
    
    For security reasons, the sender's email must be verified to create an Experience Cloud site and to send welcome emails to new site members. If you change the sender’s email address, we send a verification email to the new address. The change is pending, and we continue to use the existing address while we await verification. The requested address doesn’t take effect until you click the confirmation link in the verification email. If verification is pending for a new email address and you specify a different new address, we retain the latest value and use that value for verification.
    
    If you enter a custom value for the sender’s address and you have enabled mail relay, your Chatter emails use the relay.
4. Optional: Emails that contain sensitive data are sent through Salesforce's servers instead of through your corporate email relay. To use an alternative email address for messages that contain sensitive data without modifying your primary domain's DKIM settings, select **Use a secondary sender email address**. Then enter a custom value for the secondary sender email address.
    
    If you turn on secondary sender, emails that don’t contain sensitive data are still sent through your corporate email relay.
    
    For security reasons, you must verify the email-sending domain for the secondary sender address and the secondary sender address itself before emails are sent through it.
    
    For some emails, Salesforce uses the secondary sender address only if you select a custom email template. For example, if you don't select a custom template for the one-time password email that verifies a user's identity, Salesforce sends the email from its system address, even when you turn on secondary sender and the address is verified. To keep your site's branding consistent and make sure that emails come from your sender address and not from a Salesforce address, select custom email templates.
    
    Message routing with secondary sender depends on several factors. For example, in some cases messages like the Welcome New Member email include sensitive authentication information and are sent through the secondary sender address. However, if your members log in via single sign-on (SSO), then the Welcome New Member email doesn’t include authentication information, so it’s sent via your configured email relay and network sender address.
5. Optional: Decide how your site sends emails on behalf of users with an unverified email domain.
    
    Salesforce offers two ways to set the From address for email sent on behalf of a user with an unverified email domain. An org-wide substitute email address, set on the Deliverability Setup page, applies across your org. To use the address in your site's Sender Email Address field instead, select **Enable Email Domain Substitution**. In either case, the sender email address must be verified and use a verified email domain, or the email fails.
    
    If you turn on email domain substitution, the site's verified sender address takes precedence, even if your org has a substitute email address set. If you don't turn on email domain substitution, Salesforce uses your org's substitute email address instead, when one is set. If neither option is set, or if you turn on email domain substitution but your site's email sender address isn't verified, Salesforce suppresses email sent on behalf of a user with an unverified email domain. For examples of how different configurations send messages on behalf of users with an unverified email domain, see [Send Email for Users with Unverified Domains](https://help.salesforce.com/s/articleView?id=xcloud.security_user_email_verification_substitute_domain.htm&language=en_US).
6. Customize the content that appears in the footer of Chatter emails.
    
    All Chatter emails display the Chatter logo and Salesforce information by default unless you replace them with your logo and information. If you previously customized the logo or footer text and want to restore the default values, use the API to set these fields to `null`.
    
    1. To replace the default Chatter logo, choose a logo.
        
        The logo must be an existing document in the Documents tab and must be marked Externally Available Image. Images of 150 x 50 pixels on a transparent background work best.
    2. To replace the default footer text, enter up to 1,000 characters.
        
        The default text includes the Salesforce name and physical address. We recommend including your physical address to comply with applicable anti-spam laws.
7. To send email to users when they’re added to the site, select **Send welcome email**.
    
    Welcome emails contain login information for external members. If you don’t select this option, you must send username and password information directly to the user who’s registering for your site.
    
    Salesforce sends welcome emails when:
    
    - A site changes from Preview status to Active status. An inactive site doesn’t receive emails unless the associated org has a default portal or if the user’s profile is part of an active portal.
    - An admin adds a profile or permission set to an active site.
    - A user of an active site is assigned a profile or permission set.
    
    You can set the duration that the link provided in the welcome email is valid.
    
    1. From Setup, in the Quick Find box, enter Digital Experiences, and then click **Digital Experiences** | **Settings**.
    2. Change the link expiration duration under New User Email Settings and save your work.
    
    If a profile or permission set is part of multiple sites, users with that profile or permission set receive a welcome email from each site. The first email contains login credentials, but emails from subsequent sites simply contain a link to the site.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_note.png)
    
    Note The BCC compliance email setting isn't available for Experience Cloud site welcome emails.
8. To send email to users when they receive a one-time password, for One-Time Password, look up and select the email template, Communities: One-Time Password Email.
    
    This one-time password email message isn’t enabled by default. If you don’t select this option, Salesforce sends a generic message for identity verification. The generic message is sent from Salesforce's system address, even if you turn on secondary sender, so users see that the email comes from Salesforce. To send the message from your secondary sender address, select a custom email template.
    
    Salesforce sends one-time password verification emails to verify a user’s identity when:
    
    - An external user attempts to log in to your Experience Cloud site with an email address.
    - An external user attempts to register a mobile or Universal 2nd Factor (U2F) device.
    - An external user changes their email address.
    
    Salesforce also sends emails with one-time passwords for device activation when users log in from an unfamiliar browser, app, or IP address. This use case isn't covered by the One-Time Password email template. To customize emails sent for device activation, use the Device Activation Verification email template.
9. To select an email template for Forgot Password, Change Password, Case Comment, User Lockout, One-Time Password, Old Email Address Change Verification, New Email Address Change Verification, Device Activation Verification, Self-Registration Micro-Batch Error, or One-Time Password For Headless Forgot Password Flow, click ![Lookup magnifying glass](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/communities/images/lookup.png). Then select an email template from the list.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_note.png)
    
    Note Password reset links expire after 24 hours.
    
    You can customize the default email templates.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_note.png)
    
    Note When you customize the contents of a default email template, use the {!Community\_Url} merge field to populate the URL for the current Experience Cloud site. This field ensures that emails have the correct URL to direct users to the appropriate site. The `{!Community_url}` merge field isn’t available for the User Lockout template.
10. Save your changes.

The system sends emails related to approvals, workflows, and changes to unscoped objects, like cases, based on site membership. For example, if a workflow triggers an email, all the recipients are grouped based on-site membership and then one email is sent to each group. If the user is a member of multiple active sites, the email comes from the oldest active site.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_note.png)

Note Objects that you can see whether you’re in a site or your internal Salesforce org are called unscoped objects. Unscoped objects include records like opportunities, accounts, cases, and the like.

Another way to customize site emails is to use these fields on the API Network object.

- CaseCommentEmailTemplateId—ID of the email template used when submitting a comment on a case.
- ChangePasswordEmailTemplateId—ID of the email template used when notifying users that their password has been reset.
- ChgEmailVerNewEmailTemplateId—ID of the email template used when notifying users that their email address has been changed. This template is sent to the new email address.
- ChgEmailVerOldEmailTemplateId—ID of the email template used when notifying users that their email address has been changed. This template is sent to the old email address.
- DeviceActEmailTemplateId—ID of the email template used when users log in from an unrecognized browser, app, or IP address. The email contains a one-time password that users enter to verify their identity.
- EmailFooterLogoId—ID of the Document object that displays as an image in the footer of the site Chatter emails.
- EmailFooterText—Text that displays in the footer of site Chatter emails.
- EmailSenderAddress—Read only. Email address from which site emails are sent.
- EmailSenderName—Name from which site emails are sent.
- ForgotPasswordEmailTemplateId—ID of the email template used when users forget their password.
- LockoutEmailTemplateId—ID of the email template used when users try to reset their password after locking themselves out of their site from too many login attempts.
- NewSenderAddress—Email address that has been entered as the new value for EmailSenderAddress but hasn’t been verified yet. After a user has requested to change the sender email address and has successfully responded to the verification email, the NewSenderAddress value overwrites the value in EmailSenderAddress. This value becomes the email address from which site emails are sent.
    - If verification is pending for a new email address, and you set NewSenderAddress to null, the verification request is canceled.
    - NewSenderAddress is automatically set to null after EmailSenderAddress has been set to the new verified address.
    - If verification is pending for a new email address, and you specify a different new address for this field, only the latest value is retained and used for verification.
- OptionsSendWelcomeEmail—Determines whether a welcome email is sent when a new user is added to the site.
- VerificationEmailTemplateId—ID of the email template used when users must verify their identity, for example, when they log in without a password or from a new device.
- WelcomeEmailTemplateId—ID of the email template used when sending welcome emails to new site members.

#### See Also

- [Merge Fields for Experience Cloud Sites](https://help.salesforce.com/s/articleView?id=experience.merge_fields_communities.htm&release=264.0.0&type=5 "You can personalize the email that you send to Experience Cloud site members by adding merge fields to your email templates.")
- [Customize Salesforce Tabs + Visualforce Sites](https://help.salesforce.com/s/articleView?id=experience.networks_customize.htm&release=264.0.0&type=5 "Update basic site settings like your site URL, site name, members, login options, and general preferences in the Administration tile of Experience Workspaces.")
- [Customize Buttons on the Tabbed Activity Composer](https://help.salesforce.com/s/articleView?id=sales.activitytimeline_configure_call_task_event_tabs.htm&type=5&language=en_US)
- [Use Your Classic Email Templates in Lightning Experience](https://help.salesforce.com/s/articleView?id=sales.classic_templates_in_lightning.htm&type=5&language=en_US)