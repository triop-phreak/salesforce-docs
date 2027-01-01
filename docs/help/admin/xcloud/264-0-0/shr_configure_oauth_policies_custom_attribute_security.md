---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 78dfd11b7d42db1153795f940434d2e351169f312c207b1b8dc282d41369b6c7
title: "Configure OAuth Policies: Custom Attribute Security Control"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/shr_configure_oauth_policies_custom_attribute_security.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.shr_configure_oauth_policies_custom_attribute_security.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f4adba4073aac3f805eccf80d9c5395a46c92300e11e89c8cc41109b5db7e360
description: This security setting lets Salesforce admins define and restrict the specific user-level metadata and company claims that are injected into the cryptographically signed OAuth ID token.
products:
  - Security
release: "264"
---
# Configure OAuth Policies: Custom Attribute Security Control

This security setting lets Salesforce admins define and restrict the specific user-level metadata and company claims that are injected into the cryptographically signed OAuth ID token.

## Control Name

External Client Apps: Configure OAuth Policies: Custom Attribute Security

## Recommended Configuration

Configure a Custom Attribute for External Client Apps.

## Control Overview

This security setting lets Salesforce admins define and restrict the specific user-level metadata and company claims that are injected into the cryptographically signed OAuth ID token.

## Security Risk If Not Configured

Without explicitly defined custom attributes and associated security policies, third-party integrations can perform unauthorized harvesting of organizational metadata by extracting sensitive information from default or overly permissive token payloads.

## Threat Scenarios

A malicious or poorly governed third-party application programmatically scrapes internal company structures, department hierarchies, or custom user fields included in the ID token to build a detailed map of the internal corporate environment.

## Estimated CVSS Score Range

High (7.0–8.9).

## Risk Impact Considerations

The unauthorized collection of metadata facilitates targeted social engineering attacks and shadow profiling of the workforce, potentially exposing internal business logic and administrative relationships to external entities.

## Higher Risk When

The integration is granted broad data access permissions or when the ID token includes high-entropy identifiers that can be correlated across multiple external data sets.

## Low Risk When

If the company enforces a strict allowlist for ID token claims and uses a hardened token exchange handler to sanitize all outbound identity assertions.

## Business and Integration Considerations

Implementing restricted custom attributes makes sure that external partners only receive the minimum data required for functional authorization while maintaining compliance with corporate data residency and privacy standards.

## Recommended Remediation

Go to the OAuth Policies of the External Client App to define a limited set of custom attributes and make sure that only necessary organizational metadata is exposed in the ID token.

## Security Health Review Guidance

Security Health Review identifies the granular control of identity claims as a strongly recommended defense against metadata harvesting, so that third-party integrations operate under a strict need-to-know model for all company data.

#### See Also

- [Custom Attributes for External Client Apps](https://help.salesforce.com/s/articleView?id=xcloud.meta_custom_attributes_for_external_client_apps.htm&type=5&language=en_US)