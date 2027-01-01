---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5b4c8b5317e5702d8243303f5c256eced1c942fb218a1be1bde60522eb495c51
title: Adopt Authorized Email Domains (Release Update)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_adopt_authorized_email_domains.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_adopt_authorized_email_domains.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c957f37e56443394097e50488b3ccd50788d444c8651242056011e1e786474a1
description: If you previously worked with Salesforce Customer Support to disable email change verifications, set up authorized email domains instead. Salesforce is retiring the existing exemption process for disabling this feature, and authorized email domains provide the same benefit. This update is available starting in Spring ’26.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Adopt Authorized Email Domains (Release Update)

If you previously worked with Salesforce Customer Support to disable email change verifications, set up authorized email domains instead. Salesforce is retiring the existing exemption process for disabling this feature, and authorized email domains provide the same benefit. This update is available starting in Spring ’26.

**Where:** This change applies to Lightning Experience, Salesforce Classic, and the Salesforce mobile app in all editions.

**When:** Salesforce enforces this update in Winter ’27. To get the major release upgrade date for your instance, go to [Trust Status](https://status.salesforce.com/), search for your My Domain name or instance, and click the maintenance tab.

**Why:** The process to disable email change verification relied on a manual change by Salesforce Customer Support, which created operational inefficiencies and potential risks. With authorized email domains, you simplify the onboarding process for new users by using domain-level email verification. Email verification is bypassed for users with email addresses on a domain that you trust.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-salesforce_release_notes-260-0-0-production-enus/ba62a63b-6cd1-440e-8d24-e867afab0363/images/icon_note.png)

Note These changes relate to the verification of email addresses stored in Salesforce and the ability to send email from Salesforce. There’s no change to the requirements for account verification for access to Salesforce.

**How:** To review this update, from Setup, in the Quick Find box, enter Release Updates, and then select **Release Updates.** For Adopt Authorized Email Domains, follow the testing and activation steps.

#### See Also

- [_Salesforce Help:_ Authorize a Domain for Return Email Verification](https://help.salesforce.com/s/articleView?id=xcloud.security_user_email_verification_domain_auth.htm&type=5&language=en_US)
- [_Knowledge Article:_ Disable 'Email Change Verification'](https://help.salesforce.com/s/articleView?id=000385107&type=1&language=en_US)