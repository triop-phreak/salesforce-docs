---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f9a1ffda964b2348b64d446b9c4fee1f45cdfafe226a127e7bea23820c115cf7
title: "Manage Mobile Policies for a Connected App: Mobile PIN Complexity Control"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/shr_manage_mobile_policies_for_a_connected_app_mobile_pin_complexity.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.shr_manage_mobile_policies_for_a_connected_app_mobile_pin_complexity.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ad1ebf51eb8f1b9e1faf18c96d1559dbacd9dcbaf40cf045af2952dbea94493a
description: This security setting mandates a specific cryptographic entropy level for local application access by requiring a minimum eight-digit numerical sequence to unlock the mobile interface.
products:
  - Security
release: "264"
---
# Manage Mobile Policies for a Connected App: Mobile PIN Complexity Control

This security setting mandates a specific cryptographic entropy level for local application access by requiring a minimum eight-digit numerical sequence to unlock the mobile interface.

## Control Name

Connected Apps: Manage Mobile Policies for a Connected App: Mobile PIN Complexity

## Recommended Configuration

Pin Length - Select "8 digits".

## Control Overview

This security setting mandates a specific cryptographic entropy level for local application access by requiring a minimum eight-digit numerical sequence to unlock the mobile interface.

## Security Risk If Not Configured

Weak PIN length requirements for mobile connected apps lead to a vulnerability where local data is susceptible to simple brute-force attacks or observed PIN guessing by unauthorized individuals.

## Threat Scenarios

An attacker who has gained physical possession of a mobile device successfully bypasses a short four-digit PIN through a rapid trial-and-error sequence or by identifying common numerical patterns used for low-complexity authentication.

## Estimated CVSS Score Range

High (7.0–8.9).

## Risk Impact Considerations

Failure to enforce an 8-digit PIN facilitates unauthorized entry into the mobile application, granting full access to cached customer records and the ability to execute API calls using the active session token.

## Higher Risk When

When the application is used in public environments where shoulder surfing is prevalent or when the organization does not enforce a strict lockout policy after multiple failed attempts.

## Low Risk When

If the org enables biometric authentication as the primary unlock mechanism, using the 8-digit PIN only as a high-security fallback for identity verification.

## Business and Integration Considerations

An 8-digit PIN is the recommended standard for protecting highly sensitive corporate intelligence, whereas a shorter PIN may be appropriate for non-sensitive utility applications to prioritize user convenience.

## Recommended Remediation

Go to the Mobile App Settings for the Connected App, find the PIN Length field, and select the 8-digit option to increase the difficulty of unauthorized local access.

## Security Health Review Guidance

Security Health Review identifies an 8-digit PIN as a strongly recommended standard for mobile security to make sure that the mathematical difficulty of a brute-force attack is sufficient to protect the integrity of the organizational perimeter.

#### See Also

- [Manage Mobile Policies for a Connected App](https://help.salesforce.com/s/articleView?id=xcloud.connected_app_manage_mobile.htm&type=5&language=en_US)