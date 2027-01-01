---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9c98a0676f8ab1ff41915a0478d0a26eae0423ba45680a9fd096e12a6b77f03d
title: Usability Improvements for MFA Registration Pages
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_security_mfa_registration.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_security_mfa_registration.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b9984925776662a3c7340bc4bae33e3301f32bc07e24c46719256abfc4f1b00b
description: To improve the multi-factor authentication (MFA) user experience, we updated the pages where users select a verification method. The updated pages use clearer terminology that is less technical and more user-friendly. They also highlight passkeys as a recommended method, which guides users toward faster, easier, and more secure MFA. These changes improve the user experience for enforcement of the multi-factor authentication (MFA) requirement for employee users.
products:
  - Cross Cloud
release: "262"
---
# Usability Improvements for MFA Registration Pages

To improve the multi-factor authentication (MFA) user experience, we updated the pages where users select a verification method. The updated pages use clearer terminology that is less technical and more user-friendly. They also highlight passkeys as a recommended method, which guides users toward faster, easier, and more secure MFA. These changes improve the user experience for enforcement of the multi-factor authentication (MFA) requirement for employee users.

**Where:** This change applies to Lightning Experience and Salesforce Classic in all editions.

**When:** This change is available starting in July 2026.

**How:** The MFA user experience depends on your org settings. If you've [customized MFA registration to show all permitted verification methods](https://help.salesforce.com/s/articleView?id=xcloud.security_optimize_verification_method_registration.htm&language=en_US), users see this page after they enter their username and password.

![Choose a Verification Method page](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-262-0-0-production-enus/e945111b-3e0a-4011-accc-d5949363bfcc/salesforce_release_notes/images/security_choose_verification_method.png)

Otherwise, MFA registration starts with the strongest permitted method, such as a passkey. In that case, the user sees this page if they opt to register a different verification method.

When logging in with MFA, users see a similar page to choose from among their already-registered verification methods.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-262-0-0-production-enus/e945111b-3e0a-4011-accc-d5949363bfcc/images/icon_note.png)

Note These pages display verification methods only if you've [made them available to your users](https://help.salesforce.com/s/articleView?id=xcloud.mfa_config_available_verifiers.htm&language=en_US).

#### See Also

- [_Salesforce Help_: Multi-Factor Authentication for Salesforce Orgs](https://help.salesforce.com/s/articleView?id=xcloud.security_overview_2fa.htm&language=en_US)
- [_Knowledge Article_: Prepare for MFA Enforcement for All Employee Users](https://help.salesforce.com/s/articleView?id=005321561&type=1&language=en_US)
- [_Knowledge Article_: Prepare for Phishing-Resistant MFA Enforcement for Privileged Users including Admins](https://help.salesforce.com/s/articleView?id=005321563&type=1&language=en_US)