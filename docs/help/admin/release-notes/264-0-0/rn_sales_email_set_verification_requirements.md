---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 306c50f85e5a59660fab39d2df471170668616ef52d29bb3fe1f78597aea1a1d
title: Specify Which Email Domains Require Address Verification
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_sales_email_set_verification_requirements.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_sales_email_set_verification_requirements.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 71081be8954141c4f0f6770b4e6b08d264a5483c1380aa22ca205328ac83b793
description: If a trusted integration or admin manages your users’ email addresses in Salesforce, specify which domains require email address verification. By default, this user-level verification is required to send email from Salesforce. For each authorized email domain, you can require email address verification only when users change their email address, or disable address verification entirely. Previously, you contacted Salesforce Customer Support to disable email address verification for specific domains.
products:
  - Cross Cloud
release: "264"
---
# Specify Which Email Domains Require Address Verification

If a trusted integration or admin manages your users’ email addresses in Salesforce, specify which domains require email address verification. By default, this user-level verification is required to send email from Salesforce. For each authorized email domain, you can require email address verification only when users change their email address, or disable address verification entirely. Previously, you contacted Salesforce Customer Support to disable email address verification for specific domains.

**Where:** This change applies to Lightning Experience and Salesforce Classic in all editions except Database.com.

**Why:** This feature affects users’ ability to send email from Salesforce. It has no impact on user account verification or the user’s ability to log in to Salesforce.

If you currently use DomainKeys Identified Mail (DKIM) keys to bypass email address verification, Salesforce recommends that you use authorized email domains instead. Authorized email domains provide granular, domain-specific control over email address verification. Keep your active DKIM keys to support email delivery.

**How:** From Setup, in the Quick Find box, enter Authorized Email Domains, and then select **Authorized Email Domains**. Click **Edit** next to a domain, then for Require Address Verification to Send Email, select **Always**, **For Updated Addresses Only**, or **Never**.

![The Require Address Verification to Send Email field on an Authorized Email Domain.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/salesforce_release_notes/images/sales/auth_domain_require_address_verf.png)

This setting affects verification for user email addresses, user return email addresses, and [organization-wide email addresses](https://help.salesforce.com/s/articleView?id=sales.orgwide_email.htm&type=5&language=en_US).

If you select Never for one or more authorized email domains, Salesforce restricts email address updates to help protect against impersonation fraud. In that case, only users with the Manage Users or Modify All Data permission can update email addresses and return email addresses on user accounts, with one exception. Experience Cloud site users can change their own email address without verification if the new address uses a verified authorized email domain with the address verification field set to Never.

#### See Also

- [_Salesforce Help:_ Use a Verified Domain for User-Level Email Verification](https://help.salesforce.com/s/articleView?id=xcloud.security_email_verification_user_bypass.htm&type=5&language=en_US)
- [_Known Issue:_ Adding "Never" value for Authorized Email Domains causing issue in email change for Standard users](https://help.salesforce.com/s/issue?id=a02g700000Fb1MH)