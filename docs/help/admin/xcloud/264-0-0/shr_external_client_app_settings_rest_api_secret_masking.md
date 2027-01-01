---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dbf7cb3ccc8c2db0f776fbd860506c5bb4f66d9c471fcb7abc476a5ba7050fbc
title: "External Client App Settings: REST API Secret Masking Control"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/shr_external_client_app_settings_rest_api_secret_masking.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.shr_external_client_app_settings_rest_api_secret_masking.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b7d3a494db7cf2376c9b44c5d546a0457e604e462a16a25247aa01e4a1e2e9d0
description: This security setting blocks the ability to query or retrieve sensitive plaintext OAuth consumer secrets through programmatic REST API calls.
products:
  - Security
release: "264"
---
# External Client App Settings: REST API Secret Masking Control

This security setting blocks the ability to query or retrieve sensitive plaintext OAuth consumer secrets through programmatic REST API calls.

## Control Name

External Client App Settings: REST API Secret Masking

## Recommended Configuration

Allow access to External Client App consumer secrets via REST API - Off.

## Control Overview

This security setting blocks the ability to query or retrieve sensitive plaintext OAuth consumer secrets through programmatic REST API calls.

## Security Risk If Not Configured

When this access is enabled, any authenticated user or application with sufficient API permissions can programmatically extract these high-value credentials, leading to the potential mass exposure of authentication secrets.

## Threat Scenarios

An attacker compromises a user account with administrative or developer permissions and runs a script to harvest all consumer secrets via the REST API to gain persistent, unauthorized access to integrated systems.

## Risk Impact Considerations

The exposure of these secrets allows an unauthorized actor to bypass standard login protocols and impersonate a trusted external application, leading to a complete compromise of the data shared between systems.

## Higher Risk When

Your org uses many third-party integration tools that have broad access to the REST API, as a single compromised integration could lead to the theft of all other application secrets.

## Low Risk When

If you have implemented strict IP address restrictions for all API access and use short-lived session tokens that limit the window of opportunity for an attacker to run extraction scripts.

## Business and Integration Considerations

Disabling this access prevents custom administrative tools or automated monitoring scripts from programmatically verifying or auditing the consumer secrets used by your external applications.

## Recommended Remediation

Go to the External Client Apps settings in Setup and make sure the toggle for allowing access to consumer secrets via the REST API is set to off.

## Security Health Review Guidance

Security Health Review identifies the restriction of secret access via the REST API as a mandatory architectural standard to make sure that sensitive credentials remain encrypted and accessible only through the secure Salesforce user interface.

#### See Also

- [Stage, Rotate, and Delete OAuth Credentials for an External Client App](https://help.salesforce.com/s/articleView?id=xcloud.eca_stage_oauth_credentials.htm&type=5&language=en_US)