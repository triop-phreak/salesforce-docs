---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2573f6d4c4c1a06888d39b28fe7d7ac910eca8346b9cf36740501106c8d5fbba
title: Avoid Email Disruption with Automatic June Updates
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_security_email_substitution_june_update.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_security_email_substitution_june_update.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e7305f11bafab30c494b8c269823aa732c88f3cc8a0fd55e3ea1b55dddfb5c12
description: Salesforce is taking steps to help prevent email delivery disruption when Salesforce removes your temporary email-sending domain allowlist. Starting June 23, 2026, we turn on a substitute email address for unverified domains.
products:
  - Cross Cloud
release: "262"
---
# Avoid Email Disruption with Automatic June Updates

Salesforce is taking steps to help prevent email delivery disruption when Salesforce removes your temporary email-sending domain allowlist. Starting June 23, 2026, we turn on a substitute email address for unverified domains.

**Where:** This change applies to Lightning Experience and Salesforce Classic in all editions except Salesforce Free Suite and Database.com. This change has no impact on trial orgs.

**When:** Salesforce plans to enable the “Use a substitute email address for unverified domains” Deliverability setting in Government Cloud orgs the week of July 7, 2026. For all other orgs, we plan to enable that setting June 23–July 3, 2026.

To review when Salesforce removes temporary allowlists, see [Mandatory Sending-Email Domain Verification Timeline](https://help.salesforce.com/s/articleView?id=005316660&type=1&language=en_US).

**Why:** Salesforce only sends email from an unverified domain if the email domain is on the temporary allowlist or the substitute email address is enabled in your org. If you can't verify your allowlisted domains before Salesforce removes the temporary allowlist, the substitute email address enables those users to keep sending email from Salesforce. Similarly, if you add users with a new email domain, this setting enables those users to send email from Salesforce until you can verify the new email domain.

**How:** No action is required if you previously verified your email-sending domains and you want Salesforce to send email for users with an unverified email domain.

If you prefer not to use the substitution email address, from Setup, in the Quick Find box, enter Deliverability, and then select **Deliverability**. Deselect **Use a substitute email address for unverified domains**, and then save your changes.

If you turn off that setting, Salesforce no longer sends email from unverified domains, including new email domains. To enable users to send email from Salesforce via a new email domain, verify that domain with a DKIM key or authorized email domain.

#### See Also

- [_Salesforce Help:_ Send Email for Users with Unverified Domains](https://help.salesforce.com/s/articleView?id=xcloud.security_user_email_verification_substitute_domain.htm&type=5&language=en_US)
- [_Salesforce Help:_ Determine How to Verify Your Email-Sending Domains](https://help.salesforce.com/s/articleView?id=xcloud.security_user_email_verification_domain_auth.htm&type=5&language=en_US)
- [Verify Your Email Domain Ownership](https://help.salesforce.com/s/articleView?id=release-notes.rn_sales_productivity_email_domain_verify.htm&release=262.0.0&type=5 "To avoid disruption in email sent from Salesforce, verify the domains that you own with a DomainKeys Identified Mail (DKIM) key or an authorized email domain. As part of our ongoing efforts to strengthen the security of our email services, email domain verification is now mandatory. Salesforce no longer delivers emails from unverified domains, even if the email address is verified.")