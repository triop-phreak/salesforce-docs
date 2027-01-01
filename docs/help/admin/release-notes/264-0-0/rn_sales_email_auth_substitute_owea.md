---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8a54aa1abdba2ae187dad2ce1bbc10827ce8192dd7fa91fea62ee6e63ace3ad0
title: Set the From Address for Email Sent for Users with Unverified Domains
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_sales_email_auth_substitute_owea.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_sales_email_auth_substitute_owea.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 58c1362802f86c12909c5a4c6389add808e46c5346fdb51626aa5d980db47fe5
description: Select an organization-wide email address to use as the From address when Salesforce sends email for users with an unverified email domain. With this option, outgoing email uses a From address that reflects your company’s brand.
products:
  - Cross Cloud
release: "264"
---
# Set the From Address for Email Sent for Users with Unverified Domains

Select an organization-wide email address to use as the From address when Salesforce sends email for users with an unverified email domain. With this option, outgoing email uses a From address that reflects your company’s brand.

**Where:** This change applies to Lightning Experience and Salesforce Classic in all editions except Salesforce Free Suite and Database.com.

**When:** This feature was first released in late Summer ’26.

**Why:** The Substitute Email Address on the Deliverability page defines your org-wide substitute email address for unverified email domains. For each Experience Cloud site, you can specify a different From address for email sent on behalf of site users with an unverified email domain. See [Send Site Emails from a Verified Address with Email Domain Substitution](https://help.salesforce.com/s/articleView?id=release-notes.rn_experiences_domain_substitution.htm&release=264.0.0&type=5 "Specify the From address that each Experience Cloud site uses to send email on behalf of a user with an unverified email domain. If your org has more than one site or brand, you can match each site's outgoing email to its own branding, instead of using a single org-wide address. Substitution is off by default, and you turn it on per site, so you decide where it applies.").

**How:** From Setup, in the Quick Find box, enter Deliverability, and then select **Deliverability**. Select **Use a substitute email address for unverified domains**, and then for Substitute Email Address, select an organization-wide email address.

![The Substitute Email Address selector field](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/salesforce_release_notes/images/sales/substitute_unverified_domains_owea.png)

Only organization-wide email addresses that meet all of these conditions appear in the list. The email domain is verified, the email address is verified, and “Allow All Profiles to Use this From Address” is enabled.

If you don’t select a substitute address, Salesforce sends email for those users from `email@UniqueId.sfcustomeremail.com`, where UniqueId is your Experience Cloud site ID or org ID.

#### See Also

- [_Salesforce Help:_ Send Email for Users with Unverified Domains](https://help.salesforce.com/s/articleView?id=xcloud.security_user_email_verification_substitute_domain.htm&type=5&language=en_US)
- [_Salesforce Help:_ Organization-Wide Email Addresses](https://help.salesforce.com/s/articleView?id=sales.orgwide_email.htm&type=5&language=en_US)