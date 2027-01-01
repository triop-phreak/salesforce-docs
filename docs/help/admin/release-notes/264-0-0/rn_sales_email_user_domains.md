---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 83b07c8b5ffa6e9064e71293cecce4f789a5161687a18c84f12a489fe8558c64
title: Track Email Address Verification Across User Domains
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_sales_email_user_domains.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_sales_email_user_domains.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3428dd97bbcb0fdb2d023be0df1b0858dc80371aacae70ff8094c3f60e3841b7
description: Get a list of the email domains used in your active users’ email addresses and return email addresses. The User Email Domains page in Setup also includes verified and unverified address counts for each domain.
products:
  - Cross Cloud
release: "264"
---
# Track Email Address Verification Across User Domains

Get a list of the email domains used in your active users’ email addresses and return email addresses. The User Email Domains page in Setup also includes verified and unverified address counts for each domain.

**Where:** This change applies to Lightning Experience and Salesforce Classic in all editions except Database.com.

**Why:** Salesforce requires user-level and domain-level email verification. Users verify their email address via a verification link. Email domain verification requires an active DomainKeys Identified Mail (DKIM) key or a verified Authorized Email Domain for the email domain—the part after the at (@) symbol. If a user sets a different return email address, verification of that email address and email domain is also required.

Salesforce only sends email from a user’s email address when all verification requirements are met. Use the User Email Domains list to identify the email domains to verify. You can also use that information to decide whether to use a substitute email address for users with unverified email domains.

**How:** From Setup, in the Quick Find box, enter User Email Domains, and then select **User Email Domains**. To populate the table, click **List Domains**.

![User Email Domains page](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/salesforce_release_notes/images/sales/email_user_domains.png)

#### See Also

- [_Salesforce Help:_ Identify Your Email-Sending Domains](https://help.salesforce.com/s/articleView?id=xcloud.security_email_domains_identify.htm&type=5&language=en_US)
- [_Salesforce Help:_ Requirements to Send Email from Salesforce](https://help.salesforce.com/s/articleView?id=xcloud.security_email_verification_requirements.htm&type=5&language=en_US)