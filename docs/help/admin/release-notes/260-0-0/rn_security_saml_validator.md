---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f2523be7a0fa671f1ab7d84bd559097a1ef8d332434a51eace97d795d8af230e
title: Check Authentication Method Strength with the SAML Assertion Validator
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_security_saml_validator.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_security_saml_validator.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1c065403b69e105ae6cc1b97b8a0443ace965bc6437ba9a5bd0b624d693bc840
description: We made it easy to check for strong authentication methods in SAML responses from your single sign-on (SSO) identity provider. You can now use the SAML Assertion Validator to check the strength of Authentication Method Reference (AMR) and Authentication Context Class Reference (ACR) values. Previously, the SAML Assertion Validator showed you ACR values but not AMR values, and it didn't include any information about their strength.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Check Authentication Method Strength with the SAML Assertion Validator

We made it easy to check for strong authentication methods in SAML responses from your single sign-on (SSO) identity provider. You can now use the SAML Assertion Validator to check the strength of Authentication Method Reference (AMR) and Authentication Context Class Reference (ACR) values. Previously, the SAML Assertion Validator showed you ACR values but not AMR values, and it didn't include any information about their strength.

**Where:** This change applies to Lightning Experience and Salesforce Classic in all editions. This change is currently English-only. Translations are scheduled to be available in late March 2026.

**How:** On the Single Sign-On Settings page, go to the SAML Assertion Validator. Enter your SAML assertion or select a specific configuration. Check section 2 in the Results section for ACR and AMR values. Here's an example.

![SAML Assertion Validator results with weak ACR value and strong AMR value](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-salesforce_release_notes-260-0-0-production-enus/ba62a63b-6cd1-440e-8d24-e867afab0363/salesforce_release_notes/images/security/saml_validator.png)

#### See Also

- [_Salesforce Help_: Troubleshoot SAML Assertion Errors](https://help.salesforce.com/s/articleView?id=xcloud.sso_saml_validation.htm&language=en_US)