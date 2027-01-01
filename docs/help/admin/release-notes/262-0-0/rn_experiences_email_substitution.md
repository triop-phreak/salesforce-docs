---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 00f608b111f5b8c1bb761c14fd12b19fc161875af203ecf0f44e1e841479193f
title: Enable All Site Users to Send Email
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_experiences_email_substitution.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_experiences_email_substitution.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 888b2ac481b64cca76bc33ff622dedb341003e04ccf44ec969ee6bbf8e0e3b74
description: Salesforce now requires both domain-level and user-level verification to send email. Enable users whose email domains you can't verify to send email from your sites. For example, enable people who use public email services such as yahoo.com or icloud.com to send messages from a site.
products:
  - Cross Cloud
release: "262"
---
# Enable All Site Users to Send Email

Salesforce now requires both domain-level and user-level verification to send email. Enable users whose email domains you can't verify to send email from your sites. For example, enable people who use public email services such as yahoo.com or icloud.com to send messages from a site.

**Where:** This change applies to [Aura, LWR, and Visualforce sites](https://help.salesforce.com/s/articleView?id=experience.exp_cloud_basics_glossary.htm&type=5&language=en_US) and Salesforce Sites accessed through Lightning Experience and Salesforce Classic in Enterprise, Performance, Unlimited, and Developer editions.

#### See Also

- [Keep Email Flowing for Users with Unverified Domains](https://help.salesforce.com/s/articleView?id=release-notes.rn_sales_productivity_email_substitute_unverified.htm&release=262.0.0&type=5 "Enable users whose email domains you can’t verify—such as users with public email addresses, consultants, and site users—to send email from Salesforce. With your substitute email address, the user’s display name remains unchanged, but the From address uses an organization-wide email address or an email address that ends with .sfcustomeremail.com. This option also applies to system-generated emails and emails sent via shared email accounts with an unverified domain.")
- [Verify Your Email Domain Ownership](https://help.salesforce.com/s/articleView?id=release-notes.rn_sales_productivity_email_domain_verify.htm&release=262.0.0&type=5 "To avoid disruption in email sent from Salesforce, verify the domains that you own with a DomainKeys Identified Mail (DKIM) key or an authorized email domain. As part of our ongoing efforts to strengthen the security of our email services, email domain verification is now mandatory. Salesforce no longer delivers emails from unverified domains, even if the email address is verified.")