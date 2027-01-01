---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f679e05d2346ddfc4c4e5d71021f4ed5d5f8c14a2f75a5eb1e9153ab42cd69ee
title: "External Client App Settings: Metadata Secrets Protection Control"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/shr_external_client_app_settings_metadata_secrets_protection.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.shr_external_client_app_settings_metadata_secrets_protection.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3d454a3b3bfafac94aef40c6d96615cfd1599d6893bac0b7748a183d122fb89f
description: This security setting prevents the sensitive plaintext consumer secrets used for OAuth authentication from being retrieved or exported through the Salesforce Metadata API.
products:
  - Security
release: "264"
---
# External Client App Settings: Metadata Secrets Protection Control

This security setting prevents the sensitive plaintext consumer secrets used for OAuth authentication from being retrieved or exported through the Salesforce Metadata API.

## Control Name

External Client App Settings: Metadata Secrets Protection

## Recommended Configuration

Allow access to External Client App consumer secrets via Metadata API - Off.

## Control Overview

This security setting prevents the sensitive plaintext consumer secrets used for OAuth authentication from being retrieved or exported through the Salesforce Metadata API.

## Security Risk If Not Configured

When this access is enabled, any user or automated process with metadata read permissions can extract cryptographic secrets into local files, version control systems, or developer environments, creating a massive vulnerability for credential theft.

## Threat Scenarios

A developer inadvertently commits an exported metadata file containing a plaintext consumer secret to a public code repository, allowing an external attacker to hijack the identity of the integrated application.

## Estimated CVSS Score Range

High (7.0–8.9).

## Risk Impact Considerations

The exposure of a consumer secret allows an unauthorized party to impersonate a trusted application, potentially gaining full access to the data and administrative functions of the linked Salesforce org.

## Higher Risk When

If your company frequently uses third-party continuous integration and deployment tools that automatically pull metadata into external, less-secure environments.

## Low Risk When

If you have restricted the modify all data and view setup permissions to a very small group of highly trusted Salesforce admins and use encrypted environment variables for all external integrations.

## Business and Integration Considerations

Disabling this access means that developers cannot use standard metadata deployment tools to move secrets between environments, requiring manual entry or specialized secure credential injection during the deployment process.

## Recommended Remediation

Go to the External Client Apps settings in Setup and make sure the toggle for allowing access to consumer secrets via the Metadata API is set to off.

## Security Health Review Guidance

Security Health Review identifies the masking of consumer secrets as a mandatory standard for secret management, so that sensitive authentication credentials never leave the encrypted boundaries of the Salesforce platform.

#### See Also

- [Use REST API for Access to External Client](https://help.salesforce.com/s/articleView?id=release-notes.rn_security_eca_use_rest_api_for_creds_ru.htm&release=250&type=5&language=en_US)
- [App OAuth Consumer Credentials (Release Update)](https://help.salesforce.com/s/articleView?id=release-notes.rn_security_eca_use_rest_api_for_creds_ru.htm&release=250&type=5&language=en_US)