---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e9cacd1bb287034c04ae0eb6939b95806fa84c1f0bf0d92cb66530af07964d8f
title: Determine How to Verify Your Email-Sending Domains
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_user_email_verification_domain_auth.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_user_email_verification_domain_auth.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 275ad81533bb6f81c1ea46d0c845fe86040439a8a6bacc226c01b8b08c258c80
description: "To send email from Salesforce on domains that you own, verification is required for each of your email-sending domains. Determine the best method to verify your email domains: DomainKeys Identified Mail (DKIM), authorized email domains, or both options."
products:
  - Security
release: "264"
---
# Determine How to Verify Your Email-Sending Domains

To send email from Salesforce on domains that you own, verification is required for each of your email-sending domains. Determine the best method to verify your email domains: DomainKeys Identified Mail (DKIM), authorized email domains, or both options.

Verify ownership of your email-sending domains via one of these methods.

DKIM keys (recommended)

DKIM attaches a digital signature to your emails, which proves they came from your domain and that the content wasn't altered in transit. This builds trust with email providers and helps your messages land in the inbox rather than in the spam folder.

Authorized email domains

A record in Salesforce for your domain that uses a DNS update to verify ownership. Consider this option if you can’t set up DKIM keys.

Because you can copy authorized email domains from production to a sandbox org, consider setting up authorized email domains in addition to DKIM keys.

## Determine Your Verification Method

1. [Identify Your Email-Sending Domains](https://help.salesforce.com/s/articleView?id=xcloud.security_email_domains_identify.htm&release=264.0.0&type=5 "Use the User Email Domains page in Setup and email logs to identify the email domains used to send email from Salesforce. List the email domains used in your active users' email addresses and return email addresses on the User Email Domains page in Setup. Then check your email logs for domains used to send system-generated email.").
    
    Use the resulting list to check your existing configuration in the next steps.
2. For each of your email-sending domains, check for a key on the DKIM Keys page in Setup.
    
    - If a DKIM key exists for the domain and the key is active, no further action is required to send email for that domain.
    - If a DKIM key exists for the domain but the key isn’t active, update DNS and activate the key.
    - If no DKIM key exists for the domain, create one and activate it.
    
    To create and activate a DKIM key, see [Create a DKIM Key](https://help.salesforce.com/s/articleView?id=xcloud.emailadmin_create_secure_dkim.htm&release=264.0.0&type=5 "DomainKeys Identified Mail (DKIM) is a security standard that attaches a digital signature to your emails to prove that they came from you. With this signature, the receiving server can verify that the message content wasn’t altered or faked during transit. DKIM builds trust with email providers, so your messages are more likely to land in the inbox instead of the spam folder. An active DKIM key verifies your domain ownership so that Salesforce can send email for your users.").
3. If you can’t create a DKIM key for one or more of your email-sending domains, [set up an authorized email domain](https://help.salesforce.com/s/articleView?id=xcloud.security_email_auth_domain_setup.htm&release=264.0.0&type=5 "Add and verify an authorized email domain, then configure address verification requirements or prepare the domain for copying to sandboxes. For example, if your users’ email addresses are in the format name@example.com, set up an authorized email domain for example.com.").
4. If a trusted integration or admin manages your users’ email addresses in Salesforce, to bypass user-level address verification a domain with an existing DKIM key, [set up an authorized email domain](https://help.salesforce.com/s/articleView?id=xcloud.security_email_auth_domain_setup.htm&release=264.0.0&type=5 "Add and verify an authorized email domain, then configure address verification requirements or prepare the domain for copying to sandboxes. For example, if your users’ email addresses are in the format name@example.com, set up an authorized email domain for example.com.").
    
    Then update the Require Email Address Verification field. See [Use a Verified Domain for User-Level Email Verification](https://help.salesforce.com/s/articleView?id=xcloud.security_email_verification_user_bypass.htm&release=264.0.0&type=5 "If a trusted integration or admin manages your users' email addresses, configure requirements for email address verification. Use authorized email domains to set requirements for each domain. Those requirements apply to user email addresses, user return email addresses, and organization-wide email addresses. Or use your active DomainKeys Identified Mail (DKIM) keys to verify addresses for new users only.")

## Send Email from Sandboxes

To send email from Salesforce, every org requires email domain verification, including sandboxes. Here are the options to enable Salesforce to send email from your sandbox.

- Enable the Deliverability setting, **Use a substitute email address for unverified domains**. See [Send Email for Users with Unverified Domains](https://help.salesforce.com/s/articleView?id=xcloud.security_user_email_verification_substitute_domain.htm&release=264.0.0&type=5 "Enable Salesforce to send email for users with email domains that you can't verify, such as site users, consultants, and users with public email addresses like yahoo.com or icloud.com. With these options, the user's display name and reply-to address remain unchanged, but the From address uses an organization-wide email address or site-specific sender address of your choice.").
- To verify email domains in a sandbox, use one of these options.
    - Set up DKIM keys in the sandbox.
        
        To maintain the security of DKIM key email signatures, you can’t copy a DKIM key to a sandbox.
    - Import authorized email domains from production into the sandbox. See [Copy Authorized Email Domains into a Sandbox](https://help.salesforce.com/s/articleView?id=xcloud.security_email_auth_domain_copy.htm&release=264.0.0&type=5 "Import verified authorized email domains from production to a sandbox without repeating DNS verification. In production, specify the authorized email domains to copy to a sandbox. Then, in a sandbox, import the available domains with one click. Only domains with \"Allow copy to sandbox\" enabled that aren't already present in the sandbox are imported, and each imported domain is an independent copy.").
        
        If you use DKIM keys in production, also set up an authorized email domain in production for each domain that you want to copy to a sandbox.
    - Set up authorized email domains in the sandbox.

#### See Also

- [Enable Salesforce to Send Email](https://help.salesforce.com/s/articleView?id=xcloud.security_user_email_verification.htm&release=264.0.0&type=5 "Before Salesforce can send email on behalf of your users, domain-level and user-level verification is required. Salesforce admins verify the domains that you own, and users verify their email and return email addresses.")
- [Create a DKIM Key](https://help.salesforce.com/s/articleView?id=xcloud.emailadmin_create_secure_dkim.htm&release=264.0.0&type=5 "DomainKeys Identified Mail (DKIM) is a security standard that attaches a digital signature to your emails to prove that they came from you. With this signature, the receiving server can verify that the message content wasn’t altered or faked during transit. DKIM builds trust with email providers, so your messages are more likely to land in the inbox instead of the spam folder. An active DKIM key verifies your domain ownership so that Salesforce can send email for your users.")
- [Set Up an Authorized Email Domain](https://help.salesforce.com/s/articleView?id=xcloud.security_email_auth_domain_setup.htm&release=264.0.0&type=5 "Add and verify an authorized email domain, then configure address verification requirements or prepare the domain for copying to sandboxes. For example, if your users’ email addresses are in the format name@example.com, set up an authorized email domain for example.com.")