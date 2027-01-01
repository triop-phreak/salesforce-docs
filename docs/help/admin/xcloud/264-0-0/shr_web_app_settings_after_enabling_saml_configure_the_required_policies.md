---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3d27c630cfdb0e835acd8906177a4fffb3465a97ee34d3c60eba952e91318f70
title: "Web App Settings: After Enabling SAML, Configure the Required Policies Control"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/shr_web_app_settings_after_enabling_saml_configure_the_required_policies.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.shr_web_app_settings_after_enabling_saml_configure_the_required_policies.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fc88a0c60082d94d77e173b64b548d68bbdd9e4b8e10cea711534bc8d2094261
description: This security setting defines the required cryptographic signing algorithms, assertion validation rules, and service provider endpoints to secure the Security Assertion Markup Language exchange between the identity provider and the web application.
products:
  - Security
release: "264"
---
# Web App Settings: After Enabling SAML, Configure the Required Policies Control

This security setting defines the required cryptographic signing algorithms, assertion validation rules, and service provider endpoints to secure the Security Assertion Markup Language exchange between the identity provider and the web application.

## Control Name

Connected Apps: Web App Settings: After enabling SAML, configure the required policies

## Recommended Configuration

After enabling SAML, configure the required policies.

## Control Overview

This security setting defines the required cryptographic signing algorithms, assertion validation rules, and service provider endpoints to secure the Security Assertion Markup Language exchange between the identity provider and the web application.

## Security Risk If Not Configured

Weak SAML policy configuration for web applications leads to a risk of identity spoofing via assertion injection and XML-based attacks that bypass standard authentication protocols.

## Threat Scenarios

An attacker intercepts an unencrypted assertion and performs an XML signature-wrapping attack or injects a forged identity claim to gain unauthorized access to a high-privilege user session.

## Estimated CVSS Score Range

High (7.0–8.9).

## Risk Impact Considerations

Failure to enforce strict SAML policies facilitates administrative account takeover and persistent session hijacking, potentially compromising the integrity of all federated data within the interconnected ecosystem.

## Higher Risk When

When the company uses outdated SHA-1 hashing algorithms or fails to mandate the encryption of the entire SAML assertion during transit.

## Low Risk When

If the company enforces SHA-256 for all digital signatures and uses a unique, short-lived nonce for every authentication request to prevent replay attacks.

## Business and Integration Considerations

Implementing hardened SAML policies ensures seamless single sign-on for the workforce while requiring the service provider to support advanced cryptographic standards and specific attribute mapping.

## Recommended Remediation

Go to the Web App Settings for the Connected App, turn on SAML, and configure the entity ID, ACS URL, and subject type while uploading the required security certificate.

## Security Health Review Guidance

Security Health Review identifies the use of robust SAML assertion policies as a strongly recommended standard to protect federated identity flows from manipulation and ensure the authenticity of every external service access request.

#### See Also

- [Integrate Service Providers as Connected Apps with SAML 2.0](https://help.salesforce.com/s/articleView?id=xcloud.connected_app_create_saml_sso.htm&type=5&language=en_US)