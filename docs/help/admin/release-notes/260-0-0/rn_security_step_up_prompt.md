---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6b087a0594d52fdc12704d049f2bd6e8de2587142701ef8ceb43edeb92a8bb2c
title: Prepare for Step-Up Authentication with an In-App Prompt
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_security_step_up_prompt.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_security_step_up_prompt.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 496bbcb18e80c58271466516d8bb4a8f068104da51e76c78f795ee44f2b9ed0e
description: With upcoming step-up authentication requirements, Salesforce prompts users to verify their identity for sensitive actions, such as report exports. To help users prepare, Salesforce now prompts them to register a verification method.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Prepare for Step-Up Authentication with an In-App Prompt

With upcoming step-up authentication requirements, Salesforce prompts users to verify their identity for sensitive actions, such as report exports. To help users prepare, Salesforce now prompts them to register a verification method.

**Where:** This change is available in Lightning Experience and Salesforce Classic in all editions.

**When:** This prompt is available on a rolling basis starting in May 2026. Step-up authentication requirements take effect starting in June 2026, beginning with report exports.

**How:** After a user logs in, they see a prompt titled “Prepare for New Identity Verification Requirements.” The prompt appears if the user doesn't have at least one of these verification methods set up:

- [Salesforce multi-factor authentication (MFA) method](https://help.salesforce.com/s/articleView?id=xcloud.mfa_supported_verification_methods.htm&language=en_US&type=5)
- Verified phone number
- Verified email address

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-salesforce_release_notes-260-0-0-production-enus/ba62a63b-6cd1-440e-8d24-e867afab0363/images/icon_note.png)

Note Users must register a verification method with Salesforce even if they log in with single sign-on (SSO). Users can’t complete step-up authentication using a verification method from their SSO identity provider.

#### See Also

- [Review and Comply with New and Upcoming Security Requirements](https://help.salesforce.com/s/articleView?id=release-notes.rn_security_enhancements_upcoming.htm&language=en_US)