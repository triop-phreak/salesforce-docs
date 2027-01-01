---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a32c641e030fe32388ef80c9398cf4d759633ee062c613c4aa2342e1c30bd493
title: "Salesforce Customer Identity: Passwordless Login Control"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/shr_salesforce_customer_identity_passwordless_login.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.shr_salesforce_customer_identity_passwordless_login.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4dad1d9a0a4b48282ddc57f239fba4b6ee03bf3539bdd11c04a5970b09196c48
description: This control lets an org replace the generic Salesforce verification screen with a custom-branded page that handles the passwordless login.
products:
  - Security
release: "264"
---
# Salesforce Customer Identity: Passwordless Login Control

This control lets an org replace the generic Salesforce verification screen with a custom-branded page that handles the passwordless login.

## Control Name

Passwordless Login

## Recommended Configuration

Enable access to Your Custom Identity verification page.

## Control Overview

This control lets an org replace the generic Salesforce verification screen with a custom-branded page that handles the passwordless login. Passwordless Authentication allows users to log in using a one-time passcode (OTP) sent via email or SMS, or through a verifiable discovery-based link, rather than a traditional static password. TOTP Authenticator apps and Security Keys (Passkeys) can also be configured.

## Security Risk If Not Configured

When not enabled or properly configured, users are forced through standard, unbranded flows that are easier for attackers to mimic in phishing campaigns, leading to users being unable to distinguish your real login process from a fake one.

## Threat Scenarios

An attacker launches a credential-harvesting site that looks exactly like the default Salesforce login. Because the company hasn't established a "Custom Identity" visual standard, users enter their sensitive OTPs into the attacker's site without suspicion.

## Estimated CVSS Score Range

Critical (9.0–10.0).

## Risk Impact Considerations

The failure to provide a consistent, branded verification experience increases the success rate of social engineering attacks, potentially compromising thousands of customer accounts and eroding trust in your digital portal.

## Higher Risk When

The risk is higher for high-traffic consumer portals where users are less technically savvy and are more likely to fall for "look-alike" login screens that lack your company's specific security markers.

## Low Risk When

Orgs use physical U2F security key in Identity Verification settings to replace vulnerable SMS/email codes where possible. These are more difficult for attackers to phish.

## Business and Integration Considerations

Implementing a custom verification page requires front-end development (Visualforce or Lightning) and coordinated testing to ensure that the verification code or link is delivered reliably across different mobile carriers and email providers.

## Recommended Remediation

Navigate to Login & Registration in your site's Administration settings, select Passwordless Login, and specify your custom page in the Identity Verification field.

## Security Health Review Guidance

Security Health Review identifies custom verification pages as a "Visual Trust Anchor," mandating that the security experience should be indistinguishable from the brand experience to help users instinctively identify fraudulent login attempts.

#### See Also

- [Identity Verification with Passwordless Login](https://help.salesforce.com/s/articleView?id=xcloud.external_identity_passwordless_login_verification_parent.htm&type=5&language=en_US)