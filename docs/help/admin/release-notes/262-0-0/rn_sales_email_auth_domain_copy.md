---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6e17179e1ec8986aa69f10e6ba180168eb478adbba7dfc521b174418a28ef026
title: Import Authorized Email Domains into a Sandbox
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_sales_email_auth_domain_copy.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_sales_email_auth_domain_copy.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a5f28685b6a6d9e7d96b24bd0d8af3429d14627fac9e88aa48abd892939e62bc
description: To skip DNS updates each time that you create a sandbox, specify the authorized email domains in production to copy to sandboxes. Then import them all into a sandbox with one click.
products:
  - Cross Cloud
release: "262"
---
# Import Authorized Email Domains into a Sandbox

To skip DNS updates each time that you create a sandbox, specify the authorized email domains in production to copy to sandboxes. Then import them all into a sandbox with one click.

**Where:** This change applies to Lightning Experience and Salesforce Classic in all editions except Database.com.

**When:** Salesforce plans to deploys this feature between June 9, 2026, and June 14, 2026.

**Why:** When you add an authorized email domain, Salesforce generates a unique verification code. To verify ownership of the domain, you add the code to the domain's DNS record. When you import authorized email domains production, you eliminate the extra verification step, so sandbox environments are ready faster.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-262-0-0-production-enus/e945111b-3e0a-4011-accc-d5949363bfcc/images/icon_note.png)

Note Salesforce recommends DKIM keys for email domain verification. However, to maintain the security of DKIM key email signatures, you can’t copy a DKIM key to a sandbox. If you use DKIM keys, enable the [substitute outbound email address](https://help.salesforce.com/s/articleView?id=xcloud.security_user_email_verification_substitute_domain.htm&type=5&language=en_US) in your sandboxes. Or consider setting up an authorized email domain in production for each domain that you want to copy to sandboxes.

**How:** In production, from Setup, in the Quick Find box, enter Authorized Email Domains, and then select **Authorized Email Domains**. For each verified domain that you want to copy to sandboxes, edit the domain, select **Allow Copy to Sandbox**, and then save your changes.

![The Allow Copy to Sandbox setting](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-262-0-0-production-enus/e945111b-3e0a-4011-accc-d5949363bfcc/salesforce_release_notes/images/sales/email_auth_domain_allow_copy.png)

In any sandbox, on the Authorized Email Domains page in Setup, click **Import from Production**.

![Import from Production button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-262-0-0-production-enus/e945111b-3e0a-4011-accc-d5949363bfcc/salesforce_release_notes/images/sales/email_auth_domain_import_button.png)

#### See Also

- [_Salesforce Help:_ Copy Authorized Email Domains to a Sandbox](https://help.salesforce.com/s/articleView?id=xcloud.security_email_auth_domain_copy.htm&type=5&language=en_US)
- [Verify Your Email Domain Ownership](https://help.salesforce.com/s/articleView?id=release-notes.rn_sales_productivity_email_domain_verify.htm&release=262.0.0&type=5 "To avoid disruption in email sent from Salesforce, verify the domains that you own with a DomainKeys Identified Mail (DKIM) key or an authorized email domain. As part of our ongoing efforts to strengthen the security of our email services, email domain verification is now mandatory. Salesforce no longer delivers emails from unverified domains, even if the email address is verified.")