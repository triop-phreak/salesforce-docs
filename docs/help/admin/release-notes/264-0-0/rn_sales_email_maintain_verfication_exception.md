---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4459b96ee1f52d2c546cb6f6de9122cd36d708e060b9ecc5a7cb83c394feecc4
title: Maintain Your Email Verification Exception (Release Update)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_sales_email_maintain_verfication_exception.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_sales_email_maintain_verfication_exception.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2b1c53fe123dccf28d86f593a9832a2e9f648ae7637ed90dfaf5209240230d99
description: If you previously disabled user email verifications through Salesforce Customer Support, configure an authorized email domain setting to maintain your exception and to preserve your users' ability to send email. When this release update is enforced, Salesforce removes the existing domain allowlists that disable email verification. This update is available starting in Winter '27 and is enforced on December 1, 2026.
products:
  - Cross Cloud
release: "264"
---
# Maintain Your Email Verification Exception (Release Update)

If you previously disabled user email verifications through Salesforce Customer Support, configure an authorized email domain setting to maintain your exception and to preserve your users' ability to send email. When this release update is enforced, Salesforce removes the existing domain allowlists that disable email verification. This update is available starting in Winter '27 and is enforced on December 1, 2026.

**Where:** This change applies to Lightning Experience and Salesforce Classic in all editions except Database.com. In affected orgs, the Maintain Your Email Verification Exception release update is present on the Release Update page in Setup.

**When:** Salesforce enforces this release update on December 1, 2026.

**Why:** This release update affects users' ability to send email from Salesforce. It has no impact on user account verification or the user's ability to log in to Salesforce.

The new Require Address Verification to Send Email field on authorized email domains gives you direct control over email verification settings in Setup, without submitting a case to Salesforce Customer Support. If you set the field to Never for one or more authorized email domains, Salesforce restricts email address updates to protect against impersonation fraud.

If you don't complete the steps in this update, then this behavior is enforced.

- Existing users who haven't verified their email address and return email address can't send email from Salesforce.
- If a user changes their email address or return address in Salesforce, that change takes effect only after the user confirms the new email address.

The Deliverability setting "Verify the ownership of email sending domains by DKIM keys" controls the verification requirement for new email addresses. When turned on, the setting exempts the first email address assigned to a user from verification if an active DomainKeys Identified Mail (DKIM) key exists for the address's domain. However, verification is still required when a user changes their email address, so that setting can’t maintain an exception to address change verification.

**How:** To review this update, from [Setup](https://help.salesforce.com/s/articleView?id=xcloud.basics_nav_setup.htm&type=5&language=en_US), in the Quick Find box, enter Release Updates, and then select **Release Updates**. If the Maintain Your Email Verification Exception release update is present, Salesforce Customer Support disabled email verifications for at least one domain via the previous process. For that release update, follow the testing and activation steps.

If you turned on the Deliverability setting "Verify the ownership of email sending domains by DKIM keys," we recommend that you configure authorized email domains for address verification requirements. Then turn off the Deliverability setting. With that configuration, authorized email domains control address verification, including after an address change, while DKIM keys perform only their primary function: improving email deliverability.

#### See Also

- [_Salesforce Help:_ Set Up an Authorized Email Domain](https://help.salesforce.com/s/articleView?id=xcloud.security_email_auth_domain_setup.htm&type=5&language=en_US)
- [_Salesforce Help:_ Use a Verified Domain for User-Level Email Verification](https://help.salesforce.com/s/articleView?id=xcloud.security_email_verification_user_bypass.htm&type=5&language=en_US)
- [Specify Which Email Domains Require Address Verification](https://help.salesforce.com/s/articleView?id=release-notes.rn_sales_email_set_verification_requirements.htm&release=264.0.0&type=5 "If a trusted integration or admin manages your users’ email addresses in Salesforce, specify which domains require email address verification. By default, this user-level verification is required to send email from Salesforce. For each authorized email domain, you can require email address verification only when users change their email address, or disable address verification entirely. Previously, you contacted Salesforce Customer Support to disable email address verification for specific domains.")
- [Release Updates](https://help.salesforce.com/s/articleView?id=release-notes.rn_ru.htm&release=264.0.0&type=5 "Salesforce periodically provides release updates that improve the performance, logic, security, and usability of our products. The Release Updates page provides a list of updates that can be necessary for your organization to enable. Some release updates affect existing customizations.")