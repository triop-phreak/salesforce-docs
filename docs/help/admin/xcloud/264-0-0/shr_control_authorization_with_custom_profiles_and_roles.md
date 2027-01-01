---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e684fc9d5f133b83f6770c298c76b1a1a4478b2f989ebe83488ed62ae8b88ddd
title: Control Authorization with Custom Profiles and Roles Control
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/shr_control_authorization_with_custom_profiles_and_roles.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.shr_control_authorization_with_custom_profiles_and_roles.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e0299ebd73571c1a4e2128acbcb8b6a32ff292694ccdac0454e8425d7f36984c
description: This control requires Salesforce admins to clone the standard "External Identity User" profile to create a custom version.
products:
  - Security
release: "264"
---
# Control Authorization with Custom Profiles and Roles Control

This control requires Salesforce admins to clone the standard "External Identity User" profile to create a custom version.

## Control Name

Control Authorization with Custom Profiles and Roles

## Recommended Configuration

Clone and customize "External Identity User".

## Control Overview

This control requires admins to clone the standard "External Identity User" profile to create a custom version, so that only the absolute minimum permissions needed for a specific community are enabled.

## Security Risk If Not Configured

Overly permissive access controls grant unnecessary data access to unauthorized users.

## Threat Scenarios

Experience Cloud (Community) users assigned the standard or default External Identity User profile scrape sensitive PII or perform internal member reconnaissance for spear-phishing.

## Estimated CVSS Score Range

High (7.0–8.9).

## Risk Impact Considerations

Relying on uncustomized profiles leads to over-permissioning, where sensitive data is inadvertently exposed to thousands of external users, resulting in a significant breach of privacy and non-compliance with data residency laws.

## Higher Risk When

The standard profile is used for high-traffic public portals or when the company has not yet enforced a "Private" external sharing model across all objects.

## Low Risk When

The custom profile is paired with Permission Set Groups to add back specific access, allowing the base profile to remain "locked down" to almost zero permissions.

## Business and Integration Considerations

Customizing profiles requires a thorough mapping of the community user's "Journey" to make sure that removing standard permissions doesn't break essential features like password resets or self-registration.

## Recommended Remediation

Go to Profiles, clone the "External Identity User" profile, name it according to its specific function, and then systematically disable all non-essential object, field, and system permissions.

## Security Health Review Guidance

Security Health Review identifies the use of custom, "cloned" profiles as a foundational step in creating a secure external perimeter, making sure that no guest or customer user ever inherits default Salesforce "Standard" permissions.

#### See Also

- [External Identity License Details](https://help.salesforce.com/s/articleView?id=platform.users_license_types_external_identity.htm&type=5&language=en_US)
- [Control Authorization with Custom Profiles and Roles](https://help.salesforce.com/s/articleView?id=xcloud.external_identity_set_up_profiles.htm&type=5&language=en_US)