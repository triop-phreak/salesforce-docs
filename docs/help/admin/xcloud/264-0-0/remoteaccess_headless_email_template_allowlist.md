---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1963e6578cfaa917f307d95e4209c553434c4cf23b51dd9e3987f004f6fd8434
title: Use Multiple Email Templates for Headless Flows
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/remoteaccess_headless_email_template_allowlist.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.remoteaccess_headless_email_template_allowlist.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4b84277abe5696d04bcc42fa6f9e06d531e347dad8402c237ee57ee890a542be
description: By default, for the verification email sent to end users, the Headless Registration Flow, Headless Passwordless Login Flow, and Headless Forgot Password Flow use the email template specified in your Experience Cloud site’s email settings. To expand your email template options, create an email template allowlist using Metadata API. For example, create an allowlist with multiple, custom email templates that each provide a different branding experience.
products:
  - Security
  - Cross Cloud
release: "264"
---
# Use Multiple Email Templates for Headless Flows

By default, for the verification email sent to end users, the Headless Registration Flow, Headless Passwordless Login Flow, and Headless Forgot Password Flow use the email template specified in your Experience Cloud site’s email settings. To expand your email template options, create an email template allowlist using Metadata API. For example, create an allowlist with multiple, custom email templates that each provide a different branding experience.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

You configure email template allowlists at the Experience Cloud site level, so an allowlist applies to headless flows configured with that Experience Cloud site. If you create an allowlist, include an `emailtemplate` parameter in your initial request to the headless API for the flow you’re building. The `emailtemplate` parameter can include only allowlisted email templates. You can send one email template per flow.

- For headless registration and passwordless login, if you don’t include an `emailtemplate` parameter, Salesforce defaults to using the email template configured in your Experience Cloud site settings. If there’s no template configured, Salesforce uses a default one-time password (OTP) email template.
- For the Headless Forgot Password Flow, you must explicitly enable email template allowlisting in your Experience Cloud site settings. If you don’t enable it, the allowlist doesn’t apply, and the `emailtemplate` parameter can include any email template in the org.

To configure an email template allowlist, follow these high-level steps.

1. Create custom email templates. See [Customize Email Sent from Experience Cloud Sites for Email Verification](https://help.salesforce.com/s/articleView?id=experience.networks_customize_email.htm&type=5&language=en_US).
2. For each email template, use Metadata API to create a NetworkEmailTmplAllowlist metadata type. Add your custom email template IDs to the emailTemplate field.
    
    For more information about working with Metadata API, see the [Metadata API Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_intro.htm).
    
    The NetworkEmailTmplAllowlist metadata type is a subtype of the NetworkAuthApiSettings metadata type that represents your Experience Cloud settings for headless identity, which is itself a subtype of the Network metadata type that represents your Experience Cloud site. Here’s an example metadata definition for the Network metadata type. Most of the definition is abridged to highlight the allowlist fields. For a full definition, see [Network](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_network.htm) in the Metadata API Developer Guide.
    
    ```markup
    <?xml version=”1.0” encoding=”UTF-8”?>
    <Network xmlns="http://soap.sforce.com/2006/04/metadata">
      […]
        <networkAuthApiSettings>
          [...]
          <emailTmplsAllowlist>
                <emailTemplate>unfiled$public/SalesNewCustomerEmail</emailTemplate>
          </emailTmplsAllowlist>
            <emailTmplsAllowlist>
                <emailTemplate>unfiled$public/SUPPORTSelfServiceNewCommentNotification</emailTemplate>
            </emailTmplsAllowlist>
            <emailTmplsAllowlist>
                <emailTemplate>unfiled$public/SupportCaseAssignmentNotification</emailTemplate>
            </emailTmplsAllowlist>
        </networkAuthApiSettings>
    </Network>
    ```
3. For the Headless Forgot Password Flow, opt in to email template allowlisting in your Experience Cloud settings. See [Configure Experience Cloud Settings for the Headless Forgot Password Flow](https://help.salesforce.com/s/articleView?id=xcloud.configure_headless_forgot_password_flow.htm&type=5&language=en_US).
4. Configure your headless flow and include the `emailtemplate` parameter in your requests as directed. See these resources.
    - For headless registration, see [Headless Registration Flow for Public Clients](https://help.salesforce.com/s/articleView?id=xcloud.remoteaccess_headless_registration_public_clients.htm&type=5&language=en_US) and [Headless Registration Flow for Private Clients](https://help.salesforce.com/s/articleView?id=xcloud.remoteaccess_headless_registration_private_clients.htm&type=5&language=en_US).
    - For headless passwordless login, see [Headless Passwordless Login Flow for Public Clients](https://help.salesforce.com/s/articleView?id=xcloud.remoteaccess_headless_passwordless_login_public_clients.htm&type=5&language=en_US) and [Headless Passwordless Login Flow for Private Clients](https://help.salesforce.com/s/articleView?id=xcloud.remoteaccess_headless_passwordless_login_private_clients.htm&type=5&language=en_US).
    - For the Headless Forgot Password Flow, see [Headless Forgot Password Flow for Customers and Partners](https://help.salesforce.com/s/articleView?id=xcloud.remoteaccess_headless_forgot_password_flow.htm&type=5&language=en_US).