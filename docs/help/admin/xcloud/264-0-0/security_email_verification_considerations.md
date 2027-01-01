---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2a451c9843413bcb4f8b80f3138733b5f32901e6ad1d90028e53e82d77b656c1
title: Considerations for Sending Email from Salesforce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_email_verification_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_email_verification_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2e92750497770724ce978d58b3ba0eb00814c8919aaa07edb18437b979bb7a28
description: Review the recommended method for verifying your email-sending domains and considerations if you use a single email-sending domain in multiple orgs. Allowlist a Salesforce-owned email domain, and understand why email address verification is important to your security.
products:
  - Security
release: "264"
---
# Considerations for Sending Email from Salesforce

Review the recommended method for verifying your email-sending domains and considerations if you use a single email-sending domain in multiple orgs. Allowlist a Salesforce-owned email domain, and understand why email address verification is important to your security.

## Recommended Domain Verification Method

To send email from Salesforce, each domain and subdomain requires separate verification via either an active DomainKeys Identified Mail (DKIM) key or a verified entry in the Authorized Email Domains list in Setup. Salesforce recommends that you verify your email-sending domains with a DKIM key.

To determine the best option for you, see [Determine How to Verify Your Email-Sending Domains](https://help.salesforce.com/s/articleView?id=xcloud.security_user_email_verification_domain_auth.htm&release=264.0.0&type=5 "To send email from Salesforce on domains that you own, verification is required for each of your email-sending domains. Determine the best method to verify your email domains: DomainKeys Identified Mail (DKIM), authorized email domains, or both options.").

## Email Domain Verification in Sandboxes

To send email from Salesforce, every org requires email domain verification, including sandboxes. To verify email domains in a sandbox, use one or more of these options.

- Enable the Deliverability setting, **Use a substitute email address for unverified domains**. See [Send Email for Users with Unverified Domains](https://help.salesforce.com/s/articleView?id=xcloud.security_user_email_verification_substitute_domain.htm&release=264.0.0&type=5 "Enable Salesforce to send email for users with email domains that you can't verify, such as site users, consultants, and users with public email addresses like yahoo.com or icloud.com. With these options, the user's display name and reply-to address remain unchanged, but the From address uses an organization-wide email address or site-specific sender address of your choice.").
- [Set up DKIM keys](https://help.salesforce.com/s/articleView?id=xcloud.emailadmin_create_secure_dkim.htm&release=264.0.0&type=5 "DomainKeys Identified Mail (DKIM) is a security standard that attaches a digital signature to your emails to prove that they came from you. With this signature, the receiving server can verify that the message content wasn’t altered or faked during transit. DKIM builds trust with email providers, so your messages are more likely to land in the inbox instead of the spam folder. An active DKIM key verifies your domain ownership so that Salesforce can send email for your users.") in the sandbox.
    
    To maintain the security of DKIM key email signatures, you can’t copy a DKIM key to a sandbox.
- Import authorized email domains from production into the sandbox. See [Copy Authorized Email Domains into a Sandbox](https://help.salesforce.com/s/articleView?id=xcloud.security_email_auth_domain_copy.htm&release=264.0.0&type=5 "Import verified authorized email domains from production to a sandbox without repeating DNS verification. In production, specify the authorized email domains to copy to a sandbox. Then, in a sandbox, import the available domains with one click. Only domains with \"Allow copy to sandbox\" enabled that aren't already present in the sandbox are imported, and each imported domain is an independent copy.").
    
    If you use DKIM keys in production, also set up an authorized email domain in production for each domain that you want to copy to a sandbox.
- Set up [authorized email domains](https://help.salesforce.com/s/articleView?id=xcloud.security_email_auth_domain_setup.htm&release=264.0.0&type=5 "Add and verify an authorized email domain, then configure address verification requirements or prepare the domain for copying to sandboxes. For example, if your users’ email addresses are in the format name@example.com, set up an authorized email domain for example.com.") in the sandbox.

## Use an Email-Sending Domain in Multiple Orgs

If you have multiple Salesforce orgs or configure Salesforce for multiple customers, each of those orgs can have users with your email-sending domain in their email addresses. For this situation, the options to verify each email-sending domain remain the same: an active DKIM key or a verified entry on the Authorized Email Domain list for each org where Salesforce sends email.

Because a DKIM key improves the deliverability of your email, Salesforce continues to recommend that you set up a DKIM key for each email-sending domain. When you configure a DKIM key, Salesforce publishes two DKIM public keys to DNS TXT records for a Salesforce-owned domain: a primary and alternate key. Salesforce uses the alternate key during key rotation. Then add CNAME and Alternate CNAME records to your domain’s DNS record. See [Create a DKIM Key](https://help.salesforce.com/s/articleView?id=xcloud.emailadmin_create_secure_dkim.htm&release=264.0.0&type=5 "DomainKeys Identified Mail (DKIM) is a security standard that attaches a digital signature to your emails to prove that they came from you. With this signature, the receiving server can verify that the message content wasn’t altered or faked during transit. DKIM builds trust with email providers, so your messages are more likely to land in the inbox instead of the spam folder. An active DKIM key verifies your domain ownership so that Salesforce can send email for your users.").

If configuring DKIM keys across multiple orgs presents a problem, authorized email domains support verification via a single DNS TXT entry per domain, with or without the `_sfdv.` or the `orgId._sfdv.` prefix. If a DNS TXT record already exists for one or more of these names, you can create a second TXT record for that name or append the verification code to the value list. See [Determine How to Verify Your Email-Sending Domains](https://help.salesforce.com/s/articleView?id=xcloud.security_user_email_verification_domain_auth.htm&release=264.0.0&type=5 "To send email from Salesforce on domains that you own, verification is required for each of your email-sending domains. Determine the best method to verify your email domains: DomainKeys Identified Mail (DKIM), authorized email domains, or both options.").

Although authorized email domains verify your domain ownership so that you can send email from Salesforce, they don’t provide the additional security and deliverability benefits of a DKIM key.

If the volume of DNS updates is prohibitive, consider enabling the substitute email domain for emails with unverified domains. See [Send Email for Users with Unverified Domains](https://help.salesforce.com/s/articleView?id=xcloud.security_user_email_verification_substitute_domain.htm&release=264.0.0&type=5 "Enable Salesforce to send email for users with email domains that you can't verify, such as site users, consultants, and users with public email addresses like yahoo.com or icloud.com. With these options, the user's display name and reply-to address remain unchanged, but the From address uses an organization-wide email address or site-specific sender address of your choice.").

## Send Email for Users with Email Domains That You Can’t Verify

For these reasons, Salesforce recommends that you use a substitute email address for unverified email domains.

- Verification of email domain ownership requires an update to the domain’s DNS record, which can take time.
- Sometimes the user can verify their email address, but you can’t verify the email domain.
    - A user with an email address that uses a public email domain like yahoo.com or icloud.com.
    - A consultant whose email address uses their company's email domain.
    - A user who logs in to your sites.

With this option, the user's display name remains unchanged, but the From address uses `email@UniqueId.sfcustomeremail.com`, where UniqueId is your org ID or Experience Cloud site ID. See [Send Email for Users with Unverified Domains](https://help.salesforce.com/s/articleView?id=xcloud.security_user_email_verification_substitute_domain.htm&release=264.0.0&type=5 "Enable Salesforce to send email for users with email domains that you can't verify, such as site users, consultants, and users with public email addresses like yahoo.com or icloud.com. With these options, the user's display name and reply-to address remain unchanged, but the From address uses an organization-wide email address or site-specific sender address of your choice.").

## Allowlist Salesforce Email Domains for Sending Email

If “Use a substitute email address for unverified domains” is enabled on the Deliverability page in Setup, Salesforce sends email from this email address: `email@UniqueId.sfcustomeremail.com`, where UniqueId is your org ID or Experience Cloud site ID. Or you can specify an organization-wide email address to use as the From address for those emails.

Even if you don’t use this option, other Salesforce customers use that email format. Also, Salesforce temporarily sends some email alerts with that email format.

If you filter inbound email, work with your IT team or networking team on these tasks.

- Add the `OrgId.sfcustomeremail.com` domain to your spam filter allowlists, where OrgId is your 18-digit org ID.
- Add the `siteId.sfcustomeremail.com` domain to your spam filter allowlists for each of your Experience Cloud sites,
- Evaluate whether to add the sfcustomeremail.com domain to your spam filter allowlists.

## Manage Email Address Verification Requirements

To send email from Salesforce, every user, including single sign-on (SSO) provisioned users, is required to verify their Salesforce email address. If a user sets a different return email address, they must verify that address separately. Salesforce also requires email domain and email address verification for shared email addresses, such as [organization-wide email addresses](https://help.salesforce.com/s/articleView?id=sales.orgwide_email.htm&type=5&language=en_US), Email-to-Case [routing addresses](https://help.salesforce.com/s/articleView?id=service.customizesupport_configuring_routing_addresses.htm&type=5&language=en_US), and Experience Cloud site [sender email addresses](https://help.salesforce.com/s/articleView?id=experience.networks_customize_email.htm&type=5&language=en_US).

If a trusted integration or admin manages your users’ email addresses in Salesforce, admins can bypass the requirement for email address verification via an authorized email domain. Or you can verify all email addresses that use a domain with an active DKIM key. Both options affect users’ ability to send email from Salesforce, and have no impact on user account verification or the user’s ability to log in to Salesforce. See [Use a Verified Domain for User-Level Email Verification](https://help.salesforce.com/s/articleView?id=xcloud.security_email_verification_user_bypass.htm&release=264.0.0&type=5 "If a trusted integration or admin manages your users' email addresses, configure requirements for email address verification. Use authorized email domains to set requirements for each domain. Those requirements apply to user email addresses, user return email addresses, and organization-wide email addresses. Or use your active DomainKeys Identified Mail (DKIM) keys to verify addresses for new users only.").

## Sender Email Verification for Experience Cloud Sites

To prevent security vulnerabilities, the sender email address for an Experience Cloud site must be a verified email address, and you can’t update it via Metadata API. Previously, Salesforce granted exceptions that let some customers update the sender email address via the `emailSenderAddress` field in Network Metadata API without verifying that the email address had an active inbox. Now, updates to this field are ignored and fail silently. To update the sender email address for an Experience Cloud site, go to the site’s **Administration** workspace, and then select **Emails**.

If you don’t have an active inbox associated with the email domain that your Experience Cloud site uses, create a temporary inbox to verify the email address. After verification, disable the inbox if you no longer need it. If you previously added a sender email address via Metadata API and never verified it, Salesforce doesn’t send messages from that address. Add the sender email address from your site’s Administration page, and then verify it. See [Customize Email Sent from Experience Cloud Sites for Email Verification](https://help.salesforce.com/s/articleView?id=experience.networks_customize_email.htm&language=en_US).

#### See Also

- [Enable Salesforce to Send Email](https://help.salesforce.com/s/articleView?id=xcloud.security_user_email_verification.htm&release=264.0.0&type=5 "Before Salesforce can send email on behalf of your users, domain-level and user-level verification is required. Salesforce admins verify the domains that you own, and users verify their email and return email addresses.")
- [Determine How to Verify Your Email-Sending Domains](https://help.salesforce.com/s/articleView?id=xcloud.security_user_email_verification_domain_auth.htm&release=264.0.0&type=5 "To send email from Salesforce on domains that you own, verification is required for each of your email-sending domains. Determine the best method to verify your email domains: DomainKeys Identified Mail (DKIM), authorized email domains, or both options.")
- [Send Email for Users with Unverified Domains](https://help.salesforce.com/s/articleView?id=xcloud.security_user_email_verification_substitute_domain.htm&release=264.0.0&type=5 "Enable Salesforce to send email for users with email domains that you can't verify, such as site users, consultants, and users with public email addresses like yahoo.com or icloud.com. With these options, the user's display name and reply-to address remain unchanged, but the From address uses an organization-wide email address or site-specific sender address of your choice.")
- [Use a Verified Domain for User-Level Email Verification](https://help.salesforce.com/s/articleView?id=xcloud.security_email_verification_user_bypass.htm&release=264.0.0&type=5 "If a trusted integration or admin manages your users' email addresses, configure requirements for email address verification. Use authorized email domains to set requirements for each domain. Those requirements apply to user email addresses, user return email addresses, and organization-wide email addresses. Or use your active DomainKeys Identified Mail (DKIM) keys to verify addresses for new users only.")