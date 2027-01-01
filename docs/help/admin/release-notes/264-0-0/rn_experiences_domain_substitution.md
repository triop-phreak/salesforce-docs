---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6f488ab5c7bcc5247de6b2d6572c6e9fb2eb87e9964166f8f1aaff03982e83b2
title: Send Site Emails from a Verified Address with Email Domain Substitution
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_experiences_domain_substitution.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_experiences_domain_substitution.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 30f49ad094d5d1d84f1f704667a3c16c2ec4fe84e969de543a4449bf66fdabfb
description: Specify the From address that each Experience Cloud site uses to send email on behalf of a user with an unverified email domain. If your org has more than one site or brand, you can match each site's outgoing email to its own branding, instead of using a single org-wide address. Substitution is off by default, and you turn it on per site, so you decide where it applies.
products:
  - Cross Cloud
release: "264"
---
# Send Site Emails from a Verified Address with Email Domain Substitution

Specify the From address that each Experience Cloud site uses to send email on behalf of a user with an unverified email domain. If your org has more than one site or brand, you can match each site's outgoing email to its own branding, instead of using a single org-wide address. Substitution is off by default, and you turn it on per site, so you decide where it applies.

**Where:** This change applies to [Aura, LWR, and Visualforce sites](https://help.salesforce.com/s/articleView?id=experience.exp_cloud_basics_glossary.htm&type=5&language=en_US) accessed through Lightning Experience and Salesforce Classic in Enterprise, Performance, Unlimited, and Developer editions.

**Why:** Salesforce offers two ways to set the From address for email sent on behalf of a user with an unverified email domain. An org-wide substitute email address, set on the Deliverability Setup page, applies across your org. This site-specific setting lets you specify a From address for each Experience Cloud site. In either case, the sender email address must be verified and use a verified email domain, or the email fails.

If you turn on email domain substitution for a site, that site's verified sender email address takes precedence, even when your org uses a substitute email address. If you don't turn on email domain substitution for a site, Salesforce uses your org's substitute email address instead, when one is set. If you don't turn on either option, Salesforce suppresses email sent on behalf of a user with an unverified email domain.

**How:** In Experience Workspaces, go to **Administration** | **Emails**, and then select **Enable Email Domain Substitution**. Substitution uses the address in your site's Sender Email Address field, so verify that address and its domain first.

![The email domain substitution section of the Emails configuration page](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/salesforce_release_notes/images/experience_cloud/domainsubstitution.png)

#### See Also

- [Set the From Address for Email Sent for Users with Unverified Domains](https://help.salesforce.com/s/articleView?id=release-notes.rn_sales_email_auth_substitute_owea.htm&release=264.0.0&type=5 "Select an organization-wide email address to use as the From address when Salesforce sends email for users with an unverified email domain. With this option, outgoing email uses a From address that reflects your company’s brand.")
- [_Salesforce Help_: Customize Email Sent from Experience Cloud Sites for Email Verification](https://help.salesforce.com/s/articleView?id=experience.networks_customize_email.htm&language=en_US)
- [_Salesforce Help_: Send Email for Users with Unverified Domains](https://help.salesforce.com/s/articleView?id=xcloud.security_user_email_verification_substitute_domain.htm&language=en_US)