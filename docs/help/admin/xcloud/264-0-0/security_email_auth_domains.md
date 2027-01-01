---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 16d26c0bec65f7977ee36a13b9eb0ff43c67bacc125dc31f69ec8181daf16481
title: Authorized Email Domains
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_email_auth_domains.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_email_auth_domains.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e35f665728d9d8435e0eddd325582df4d15e07d00d0f7911af4aee3b4d157019
description: Both DomainKey Identify Mail (DKIM) keys and authorized email domains verify ownership of your email-sending domains. Salesforce recommends DKIM because it also improves email delivery. To copy domain verification to sandboxes, use authorized email domains. If a trusted integration or admin manages users' email addresses, you can use authorized email domains to bypass email address verification.
products:
  - Security
release: "264"
---
# Authorized Email Domains

Both DomainKey Identify Mail (DKIM) keys and authorized email domains verify ownership of your email-sending domains. Salesforce recommends DKIM because it also improves email delivery. To copy domain verification to sandboxes, use authorized email domains. If a trusted integration or admin manages users' email addresses, you can use authorized email domains to bypass email address verification.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/images/icon_note.png)

Note

To determine when to use DKIM keys, authorized email domains, or both, see [Determine How to Verify Your Email-Sending Domains](https://help.salesforce.com/s/articleView?id=xcloud.security_user_email_verification_domain_auth.htm&release=264.0.0&type=5 "To send email from Salesforce on domains that you own, verification is required for each of your email-sending domains. Determine the best method to verify your email domains: DomainKeys Identified Mail (DKIM), authorized email domains, or both options.").

To use an authorized email domain for email address verification, see [Use a Verified Domain for User-Level Email Verification](https://help.salesforce.com/s/articleView?id=xcloud.security_email_verification_user_bypass.htm&release=264.0.0&type=5 "If a trusted integration or admin manages your users' email addresses, configure requirements for email address verification. Use authorized email domains to set requirements for each domain. Those requirements apply to user email addresses, user return email addresses, and organization-wide email addresses. Or use your active DomainKeys Identified Mail (DKIM) keys to verify addresses for new users only.").

- **[Set Up an Authorized Email Domain](https://help.salesforce.com/s/articleView?id=xcloud.security_email_auth_domain_setup.htm&release=264.0.0&type=5)**  
    Add and verify an authorized email domain, then configure address verification requirements or prepare the domain for copying to sandboxes. For example, if your users’ email addresses are in the format `name@example.com`, set up an authorized email domain for `example.com`.
- **[Verify an Authorized Email Domain](https://help.salesforce.com/s/articleView?id=xcloud.security_email_auth_domain_verify.htm&release=264.0.0&type=5)**  
    To verify an authorized email domain, publish its verification code in DNS. After DNS propagation completes, verify the authorized email domain in Salesforce. With successful verification, some settings become available and configured settings take effect.
- **[Copy Authorized Email Domains into a Sandbox](https://help.salesforce.com/s/articleView?id=xcloud.security_email_auth_domain_copy.htm&release=264.0.0&type=5)**  
    Import verified authorized email domains from production to a sandbox without repeating DNS verification. In production, specify the authorized email domains to copy to a sandbox. Then, in a sandbox, import the available domains with one click. Only domains with "Allow copy to sandbox" enabled that aren't already present in the sandbox are imported, and each imported domain is an independent copy.

#### See Also

- [Email Security Mechanisms](https://help.salesforce.com/s/articleView?id=xcloud.emailadmin_security_mechanisms.htm&release=264.0.0&type=5 "Salesforce supports several email security mechanisms: Transaction Layer Security (TLS), Sender Policy Framework (SPF), DomainKeys Identified Mail (DKIM), and Domain-based Message Authentication, Reporting, and Conformance (DMARC). Each mechanism protects different aspects of an email message.")
- [Requirements to Send Email from Salesforce](https://help.salesforce.com/s/articleView?id=xcloud.security_email_verification_requirements.htm&release=264.0.0&type=5 "To protect your org and brand, Salesforce requires domain-level and user-level email verification. To send email from Salesforce with your email domain, verify ownership of your email-sending domains.")
- [DomainKeys Identified Mail (DKIM) Keys](https://help.salesforce.com/s/articleView?id=xcloud.emailadmin_setup_dkim_key.htm&release=264.0.0&type=5 "Use the DKIM key feature so Salesforce can sign outbound email sent on your company’s behalf. These signatures give recipients confidence that the email was handled in a way that’s consistent with your company. An active DKIM key also verifies your domain ownership so that Salesforce can send email for your users.")