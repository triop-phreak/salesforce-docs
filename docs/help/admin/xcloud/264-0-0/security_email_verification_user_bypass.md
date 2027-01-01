---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ff94eb168c4cec24aeeff2214e00a58eca97e4bff79742bb0e6c83015ad2eb73
title: Use a Verified Domain for User-Level Email Verification
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_email_verification_user_bypass.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_email_verification_user_bypass.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a4309c699e68f56888fa6e500a4562bd9c96bb21c52b3555f4ed6e2de68b553e
description: If a trusted integration or admin manages your users' email addresses, configure requirements for email address verification. Use authorized email domains to set requirements for each domain. Those requirements apply to user email addresses, user return email addresses, and organization-wide email addresses. Or use your active DomainKeys Identified Mail (DKIM) keys to verify addresses for new users only.
products:
  - Security
release: "264"
---
# Use a Verified Domain for User-Level Email Verification

If a trusted integration or admin manages your users' email addresses, configure requirements for email address verification. Use authorized email domains to set requirements for each domain. Those requirements apply to user email addresses, user return email addresses, and organization-wide email addresses. Or use your active DomainKeys Identified Mail (DKIM) keys to verify addresses for new users only.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d17856e38">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d17856e38 ">To manage DKIM keys, configure email deliverability, or configure authorized email
              domains:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d17856e38 ">Customize Application</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d17856e38 ">To modify authorized email domains:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d17856e38 ">Email Administration</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/images/icon_note.png)

Note This feature affects users' ability to send email from Salesforce. It has no impact on user account verification or the user's ability to log in to Salesforce.

## Email Address Verification Requirements and Options

To send email from Salesforce, every user, including single sign-on (SSO) provisioned users, is required to verify their Salesforce email address. If a user sets a different return email address, Salesforce also requires that the user verify that address before the user can send email from Salesforce. Address verification is also required before Salesforce can send email from [organization-wide email addresses](https://help.salesforce.com/s/articleView?id=sales.orgwide_email.htm&type=5&language=en_US), Email-to-Case [routing addresses](https://help.salesforce.com/s/articleView?id=service.customizesupport_configuring_routing_addresses.htm&type=5&language=en_US), and Experience Cloud site [sender email addresses](https://help.salesforce.com/s/articleView?id=experience.networks_customize_email.htm&type=5&language=en_US).

Email-to-Case routing addresses and Experience Cloud site sender email addresses always require verification.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/images/icon_note.png)

Note A verification email doesn't necessarily mean that Salesforce requires you to verify the address before you can send email from Salesforce. Check the requirements in this topic to determine whether you can send email from an address without address verification.

You can use authorized email domains or DKIM keys to satisfy the address verification requirement for user email addresses and user return email addresses. An authorized email domain can also verify organization-wide email addresses. Here are the options for each method.

- Authorized email domains: Use each verified authorized email domain to verify user email addresses, user return email addresses, and organization-wide email addresses on the domain. With this option, you can require address verification only when an address changes to an address on the domain. Or, you can disable verification entirely for addresses on the domain.
- DKIM keys: Use your active DomainKeys Identified Mail (DKIM) keys to verify email addresses and return email addresses for new users. With this option, you can't configure address verification for individual domains. You also can't use DKIM keys to verify changed email addresses.

Either method satisfies the address verification requirement for the relevant addresses. For example, when you use DKIM keys to verify email addresses and an active DKIM key exists for example.com, new users with @example.com email addresses can send email from Salesforce without verifying their addresses. Address verification isn't required for those users even if Require Address Verification to Send Email is set to Always for the example.com authorized email domain.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/images/icon_note.png)

Note DKIM keys and authorized email domains serve different purposes. To help your messages land in the inbox rather than in the spam folder, Salesforce recommends that you verify your email-sending domains with a DKIM key. For the best security and most granular control, Salesforce recommends that you use authorized email domains to bypass email address verification for your domains. To follow both recommendations, verify your email-sending domains with active DKIM keys. Then, to manage email address verification for a domain, create and verify the corresponding authorized email domains.

## Set Requirements for Email Address Verification with Authorized Email Domains (Recommended)

For each authorized email domain, you can require email address verification only when users change their email address, or disable address verification entirely. The authorized email domain setting applies to user email addresses, return email addresses, and organization-wide email addresses that use that domain.

For the best security and most granular control, Salesforce recommends that you use authorized email domains to bypass email address verification for your domains. If you currently use DKIM keys for this purpose, consider switching to authorized email domains.

1. Verify your sending email domains via an authorized email domain. See [Verify an Authorized Email Domain](https://help.salesforce.com/s/articleView?id=xcloud.security_email_auth_domain_verify.htm&release=264.0.0&type=5 "To verify an authorized email domain, publish its verification code in DNS. After DNS propagation completes, verify the authorized email domain in Salesforce. With successful verification, some settings become available and configured settings take effect.").
    
    If a domain has a DKIM key but no authorized email domain, add and verify an authorized email domain for it to set domain-specific requirements.
2. From [Setup](https://help.salesforce.com/s/articleView?id=xcloud.basics_nav_setup.htm&type=5&language=en_US), use the Quick Find box to find and select **Authorized Email Domains**.
3. Click **Edit** next to the verified domain for which you want to configure user email verification.
4. Select an option for the Require Address Verification to Send Email field.
    
    ![The "Require Address Verification to Send Email" field](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/security/images/email/auth_domain_require_addr_verf.png)
    
    - To require address verification for user email addresses, user return email addresses, and organization-wide email addresses that use this domain, select **Always**. This option is the default.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/images/icon_note.png)
        
        Note If the Deliverability setting "Verify the ownership of email sending domains by DKIM keys" is enabled, an active DKIM key verifies new addresses. This setting applies to new user's email addresses that use the key's domain, including user return email addresses. DKIM verifies these addresses even when Require Address Verification to Send Email is set to Always.
    - To require address verification only for email changes, select **For Updated Addresses Only**.
        
        With this option, the authorized email domain verifies new user email addresses and return email addresses that use this domain. The authorized email domain also verifies new organization-wide email addresses that use this domain. However, updates to those email addresses require verification, subject to the Experience Cloud behavior described in this topic.
        
        This option is most commonly used when a trusted integration, such as a single sign-on (SSO) identity provider, creates user accounts, and users manage their email addresses after account creation.
    - To bypass address verification for user email addresses, user return email addresses, and organization-wide email addresses that use this domain, select **Never**. This option applies to new and updated addresses.
        
        This option is most commonly used when a trusted integration or admin manages user email addresses.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/images/icon_note.png)
        
        Note If you set the “Require Address Verification to Send Email” field to Never for one or more authorized email domains, Salesforce restricts email address updates. This restriction helps protect against impersonation fraud. Only users with the Manage Users or Modify All Data permission can update email addresses and return email addresses on user accounts, with one exception. Experience Cloud site users can change their own email address without verification if the new address uses a verified authorized email domain with the address verification field set to Never.
5. Save your changes.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/images/icon_example.png)

Example

You set up and verify an authorized email domain for example.com. Then you set the Require Address Verification to Send Email field on that authorized email domain to **Never**.

This configuration has no impact on user account verification or the user's ability to log in to Salesforce.

With this configuration, users with an email address and return email address that ends in @example.com can send email from Salesforce without verifying their email address. [Organization-wide email addresses](https://help.salesforce.com/s/articleView?id=sales.orgwide_email.htm&type=5&language=en_US) on that domain can also send email without address verification. And when one of those addresses is updated to an address that ends in @example.com, address verification isn't required for the change to take effect.

Because at least one authorized email domain never requires email address verification, Salesforce restricts email address updates. Only users with the Manage Users or Modify All Data permission can update email addresses and return email addresses on user accounts, with one exception. Experience Cloud site users can change their own email address to an address that ends in @example.com without verification.

## Email Address Changes for Experience Cloud Site Users

When Experience Cloud site users change their own email address, verification depends on the authorized email domain setting, an Identity Verification setting, and how the change is made. The Deliverability setting “Verify the ownership of email sending domains by DKIM keys” doesn't affect verification for these changes.

When an Experience Cloud site user changes their own email address, this behavior applies when the new address uses a verified authorized email domain.

When the "Require Address Verification to Send Email" field is set to **Always** or **For Updated Addresses Only**, changes through the site UI require verification, regardless of the identity-verification setting. For changes through Apex, verification is required when the Identity Verification setting, "Require identity verification for email address changes" is enabled. When that setting is disabled, Apex changes don't require verification.

When the "Require Address Verification to Send Email" field is set to **Never**, changes through the site UI or Apex don't require verification. This behavior applies regardless of the Identity Verification setting.

## Verify New User Email Addresses for All Domains with an Active DKIM Key

To use your active DomainKeys Identified Mail (DKIM) keys to verify email addresses and return email addresses for new users, enable a Deliverability setting. You can't use DKIM keys to complete email address verification for organization-wide email addresses or user email address changes.

1. Review and set up your DKIM keys.
    
    An active DKIM key is required to verify email addresses and return email addresses on that domain for new users. If you use subdomains to send email, a separate active key is required for each subdomain.
    
    1. To review your active DKIM keys, from [Setup](https://help.salesforce.com/s/articleView?id=xcloud.basics_nav_setup.htm&type=5&language=en_US), use the Quick Find box to find and select **DKIM Keys**.
    2. To verify a new email-sending domain via a DKIM key, see [Create a DKIM Key](https://help.salesforce.com/s/articleView?id=xcloud.emailadmin_create_secure_dkim.htm&release=264.0.0&type=5 "DomainKeys Identified Mail (DKIM) is a security standard that attaches a digital signature to your emails to prove that they came from you. With this signature, the receiving server can verify that the message content wasn’t altered or faked during transit. DKIM builds trust with email providers, so your messages are more likely to land in the inbox instead of the spam folder. An active DKIM key verifies your domain ownership so that Salesforce can send email for your users.") and [Activate a DKIM Key](https://help.salesforce.com/s/articleView?id=xcloud.security_email_dkim_activate.htm&release=264.0.0&type=5 "After you add a DomainKeys Identified Mail (DKIM) key in Setup and update your domain’s DNS records, wait for the DNS changes to apply across the internet before you activate the key.").
    3. To activate an existing DKIM key, see [Activate a DKIM Key](https://help.salesforce.com/s/articleView?id=xcloud.security_email_dkim_activate.htm&release=264.0.0&type=5 "After you add a DomainKeys Identified Mail (DKIM) key in Setup and update your domain’s DNS records, wait for the DNS changes to apply across the internet before you activate the key.").
2. From [Setup](https://help.salesforce.com/s/articleView?id=xcloud.basics_nav_setup.htm&type=5&language=en_US), use the Quick Find box to find and select **Deliverability**.
3. Enable **Verify the ownership of email sending domains by DKIM keys** and save your changes.
    
    ![DKIM option on the Deliverability Setup page](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/security/images/email/dkim_verf_bypass.png)
    
    This setting affects email addresses and return email addresses for new users with a Salesforce license. Changes to those addresses still require verification unless the corresponding authorized email domain’s address verification field is set to Never.
    
    For site users, see the Email Address Changes for Experience Cloud Site Users section in this topic.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/images/icon_example.png)

Example

An active DKIM key exists for example.com. On the Deliverability page in Setup, you enable **Verify the ownership of email sending domains by DKIM keys**.

This configuration has no impact on user account verification or the user's ability to log in to Salesforce. The Deliverability setting has no impact on address verification requirements for organization-wide email addresses.

With this configuration, new users with an email address and return email address that ends in @example.com can send email from Salesforce without verifying their email address.

Now, assume that a user with a Salesforce license changes their email address or return email address to a different address that ends in @example.com. Unless a verified authorized email domain for example.com has Require Address Verification to Send Email set to Never, the user can send email from Salesforce only after they verify that address.

## Switch to Authorized Email Domains for Address Verification

Salesforce recommends authorized email domains for domain-specific control over email address verification. If you currently use DKIM keys to bypass email address verification, switch to authorized email domains and keep active DKIM keys to support email delivery.

1. For each domain for which you want to bypass email address verification, [create and verify an authorized email domain](https://help.salesforce.com/s/articleView?id=xcloud.security_email_auth_domain_verify.htm&release=264.0.0&type=5 "To verify an authorized email domain, publish its verification code in DNS. After DNS propagation completes, verify the authorized email domain in Salesforce. With successful verification, some settings become available and configured settings take effect.").
2. Configure the Require Address Verification to Send Email field for each verified authorized email domain.
    
    See the "Set Requirements for Email Address Verification with Authorized Email Domains (Recommended)" section of this topic.
3. Disable address verification via DKIM keys.
    
    Keep your DKIM keys active to support email delivery.
    
    ![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/images/icon_warning.png)
    
    Warning The Deliverability setting applies to all domains with an active DKIM key. Before you disable the setting, review all domains that rely on the DKIM-based bypass. Then configure an authorized email domain for each domain where you want to bypass email address verification.
    
    1. From [Setup](https://help.salesforce.com/s/articleView?id=xcloud.basics_nav_setup.htm&type=5&language=en_US), use the Quick Find box to find and select **Deliverability**.
    2. Disable **Verify the ownership of email sending domains by DKIM keys** and save your changes.

#### See Also

- [User Email Address Verification](https://help.salesforce.com/s/articleView?id=xcloud.security_user_email_address_verification.htm&release=264.0.0&type=5 "Users can’t send outgoing email from Salesforce until their Salesforce email address and return email address are verified. Learn how to identify users with unverified email addresses and help them complete this required step.")
- [Manage User Email Address Verification](https://help.salesforce.com/s/articleView?id=xcloud.security_email_verification_manage.htm&release=264.0.0&type=5 "Users can’t send outgoing email from Salesforce until their Salesforce email address and return email address are verified. This requirement improves security in Salesforce and reduces the risk of email spoofing and spam. Identify users with unverified email addresses or return email addresses. Then learn how to initiate the verification process.")