---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 27458cfa9a954f42d8429fd1deb4fa56a082f866d8e18be30362cee4d00ccf51
title: Requirements to Send Email from Salesforce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_email_verification_requirements.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_email_verification_requirements.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3d917984d03d9eb4dbac2e34ce704a391ee26ea6354381325b20f0a070d54fec
description: To protect your org and brand, Salesforce requires domain-level and user-level email verification. To send email from Salesforce with your email domain, verify ownership of your email-sending domains.
products:
  - Security
release: "264"
---
# Requirements to Send Email from Salesforce

To protect your org and brand, Salesforce requires domain-level and user-level email verification. To send email from Salesforce with your email domain, verify ownership of your email-sending domains.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/images/icon_important.png)

Important If you disable the [substitute email address for unverified domains](https://help.salesforce.com/s/articleView?id=xcloud.security_user_email_verification_substitute_domain.htm&release=264.0.0&type=5 "Enable Salesforce to send email for users with email domains that you can't verify, such as site users, consultants, and users with public email addresses like yahoo.com or icloud.com. With these options, the user's display name and reply-to address remain unchanged, but the From address uses an organization-wide email address or site-specific sender address of your choice."), users can't send messages from Salesforce if their email domain is unverified. In some cases, users get no message and can believe that the email was sent when it was dropped.

## Domain-Level Verification

To enable Salesforce to send email from email addresses that contain a domain that you own, verify the sending email domain. For example, if your users’ email addresses are in the format `<name>@example.com`, those users can’t send email from Salesforce until you verify that you own `example.com`. We refer to that domain as a “email-sending domain.” If you send email via subdomains, each domain and subdomain requires separate verification.

This requirement applies to emails sent from Salesforce and related automations with an email-sending domain that Salesforce doesn't own, including system-generated emails. For example, Salesforce can't send emails from an organization-wide email address with an unverified email-sending domain, even if the individual email address is verified.

Each domain and subdomain requires separate verification via either an active DKIM key or a verified entry in the Authorized Email Domains list in Setup. See [Determine How to Verify Your Email-Sending Domains](https://help.salesforce.com/s/articleView?id=xcloud.security_user_email_verification_domain_auth.htm&release=264.0.0&type=5 "To send email from Salesforce on domains that you own, verification is required for each of your email-sending domains. Determine the best method to verify your email domains: DomainKeys Identified Mail (DKIM), authorized email domains, or both options.").

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/images/icon_note.png)

Note To verify your ownership, both options require an update to your domain’s DNS (Domain Name System) record. Prepare to work with your IT team or DNS provider for this step.

## Exceptions to the Domain-Level Verification Requirement

For these specific situations, domain-level verification isn’t required.

- Emails sent through Gmail™ and Office 365® (Outlook) integrations.
- Emails sent via the Salesforce Einstein Activity Capture (EAC) tool (“Inbox”).
- Emails sent with Salesforce Free Suite or in trial orgs with the `salesforce-free-mailsend.com` domain.
- Emails that end in `@gmail.com`, `@hotmail.com`, or `@outlook.com` don’t require domain-level verification. Those domains belong to the most common public email providers used to send email from Salesforce.
- Marketing Cloud or Marketing Cloud Advanced emails.
- System emails sent from a Salesforce-owned domain. For example, email sent by Salesforce from `noreply@salesforce.com`.

If you want Salesforce to send email for users with an unverified email domain, enable a deliverability setting. See [Send Email for Users with Unverified Domains](https://help.salesforce.com/s/articleView?id=xcloud.security_user_email_verification_substitute_domain.htm&release=264.0.0&type=5 "Enable Salesforce to send email for users with email domains that you can't verify, such as site users, consultants, and users with public email addresses like yahoo.com or icloud.com. With these options, the user's display name and reply-to address remain unchanged, but the From address uses an organization-wide email address or site-specific sender address of your choice.").

## Email Address Verification

To send email from Salesforce, every user, including single sign-on (SSO) provisioned users, is required to verify their Salesforce email address. If a user sets a different return email address, they must verify that address separately. Salesforce also requires address verification for shared email addresses, such as [organization-wide email addresses](https://help.salesforce.com/s/articleView?id=sales.orgwide_email.htm&type=5&language=en_US), Email-to-Case [routing addresses](https://help.salesforce.com/s/articleView?id=service.customizesupport_configuring_routing_addresses.htm&type=5&language=en_US), and Experience Cloud site [sender email addresses](https://help.salesforce.com/s/articleView?id=experience.networks_customize_email.htm&type=5&language=en_US).

Users, see [Verify Your Email Address and Return Email Address in Salesforce](https://help.salesforce.com/s/articleView?id=xcloud.security_email_verification_user_steps.htm&type=5&language=en_US).

Admins, to learn how to identify users with unverified email addresses or return email addresses and help them with verification, see [Manage User Email Address Verification](https://help.salesforce.com/s/articleView?id=xcloud.security_email_verification_manage.htm&release=264.0.0&type=5 "Users can’t send outgoing email from Salesforce until their Salesforce email address and return email address are verified. This requirement improves security in Salesforce and reduces the risk of email spoofing and spam. Identify users with unverified email addresses or return email addresses. Then learn how to initiate the verification process.").

If a trusted integration or admin manages your users’ email addresses in Salesforce, admins can bypass the requirement for user-level email verification via an authorized email domain. This feature affects users’ ability to send email from Salesforce. It has no impact on user account verification or the user’s ability to log in to Salesforce. See [Use a Verified Domain for User-Level Email Verification](https://help.salesforce.com/s/articleView?id=xcloud.security_email_verification_user_bypass.htm&release=264.0.0&type=5 "If a trusted integration or admin manages your users' email addresses, configure requirements for email address verification. Use authorized email domains to set requirements for each domain. Those requirements apply to user email addresses, user return email addresses, and organization-wide email addresses. Or use your active DomainKeys Identified Mail (DKIM) keys to verify addresses for new users only.").

#### See Also

- [Enable Salesforce to Send Email](https://help.salesforce.com/s/articleView?id=xcloud.security_user_email_verification.htm&release=264.0.0&type=5 "Before Salesforce can send email on behalf of your users, domain-level and user-level verification is required. Salesforce admins verify the domains that you own, and users verify their email and return email addresses.")