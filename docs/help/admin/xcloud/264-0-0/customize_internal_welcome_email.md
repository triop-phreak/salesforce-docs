---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 86a595f19a58f46df2a896c77c47dae9d77a89551e387fc403f6a4145c3fa38c
title: Customize the Welcome Email for Internal Users
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/customize_internal_welcome_email.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.customize_internal_welcome_email.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7870fe7a756135272ceacceb2fa60aba048e5b39ec0065e724080101189e960c
description: For more control over branding, customize the welcome email that internal users, such as employees and contractors, receive when they first access your Salesforce org. To help users meet the email verification requirement, include a verification link in your template.
products:
  - Security
  - Cross Cloud
release: "264"
---
# Customize the Welcome Email for Internal Users

For more control over branding, customize the welcome email that internal users, such as employees and contractors, receive when they first access your Salesforce org. To help users meet the email verification requirement, include a verification link in your template.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d23748e37">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d23748e37 ">To modify identity verification settings:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d23748e37 ">Customize Application</td>
          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d23748e37 ">To create or change public email template folders:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d23748e37 ">Manage Public Classic Email Templates</td>
          </tr>
        </tbody>
      </table>

This feature is supported only for Classic email templates. You can't use Lightning email templates.

These steps are for customizing the welcome email template for users who access your Salesforce org. To customize the welcome email for external users who access Experience Cloud sites, see [Customize Email Sent from Experience Cloud Sites for Email Verification](https://help.salesforce.com/s/articleView?id=experience.networks_customize_email.htm&language=en_US).

1. Create a Classic email template. See [Email Templates in Salesforce Classic](https://help.salesforce.com/s/articleView?id=sales.admin_emailtemplates.htm&language=en_US).
    
    Salesforce requires that all users must have a verified email address to send outgoing emails. To help users complete email verification when they first access Salesforce, include the `{!NewUserWelcomeEmailLink}` merge field. This field is under Organization Fields. When you include this field in the welcome email, it gets replaced with a verification link at runtime. Users click the verification link and are directed to set a password for their account. After they set their password, their email address is considered verified.
    
    If you don't want to include this link, there are other ways to meet the email verification requirement. See [User Email Address Verification](https://help.salesforce.com/s/articleView?id=xcloud.security_user_email_address_verification.htm&type=5&language=en_US).
2. Add the email to your org settings.
    1. From Setup, in the Quick Find box, enter Session Settings, and then select **Session Settings**.
    2. Under New User Welcome Email Settings, for Welcome Email Template, select ![Magnifying glass icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-identity-264-0-0-production-enus/e482eaae-1241-4ec4-8fc8-e2d93fe39892/resources-global/_corporate/images/lookup.png), and then search for your email template.
    3. If your email includes a `{!NewUserWelcomeEmailLink}` merge field, set the expiration time for the link in the **Link expires in** dropdown.
    4. Save your changes.
    5. Test that the welcome email appears as expected.