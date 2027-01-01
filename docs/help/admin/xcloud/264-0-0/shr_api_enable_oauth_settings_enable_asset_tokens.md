---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 27e304206fd8d668a2ebe4609680c05ce2ec94fe92358d149353614821c78eed
title: "API (Enable OAuth Settings): Enable Asset Tokens Control"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/shr_api_enable_oauth_settings_enable_asset_tokens.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.shr_api_enable_oauth_settings_enable_asset_tokens.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 20264caf9b254e7318649b6bf02624bbdc76c61fa737457722451ce3a704fed9
description: Asset Tokens are a specialized JWT-based authentication method that link a Salesforce session directly to a specific physical device or "asset".
products:
  - Security
release: "264"
---
# API (Enable OAuth Settings): Enable Asset Tokens Control

Asset Tokens are a specialized JWT-based authentication method that link a Salesforce session directly to a specific physical device or "asset".

## Control Name

Connected Apps: API (Enable OAuth Settings): Enable Asset Tokens

## Recommended Configuration

Enable Asset Tokens.

## Control Overview

Asset Tokens are a specialized JWT-based authentication method that link a Salesforce session directly to a specific physical device or "asset" rather than just a user, providing granular identity for the Internet of Things (IoT).

## Security Risk If Not Configured

Without Asset Tokens, companies often fall back on generic service account credentials for devices, which can't verify if the requesting hardware is the specific, authorized device it claims to be.

## Threat Scenarios

An attacker "clones" the credentials from a legitimate IoT device and uses them to register a rogue, unauthorized device that sends fraudulent sensor data or extracts sensitive telemetry from your Salesforce Org.

## Estimated CVSS Score Range

Critical (9.0–10.0).

## Risk Impact Considerations

The absence of device-level identity leads to a loss of data integrity and "non-repudiation," making it impossible to prove which specific piece of hardware performed an action or accessed a record.

## Higher Risk When

The risk is significantly higher when devices are deployed in unsecured physical environments (like public kiosks or remote sensors) where the hardware can be tampered with or the local storage can be scraped for static credentials.

## Low Risk When

The scenario is lower risk when Asset Tokens are implemented with Certificate-Based Authentication, making sure that the device must prove possession of a unique hardware-bound private key to receive a token.

## Business and Integration Considerations

Implementing Asset Tokens requires a strategy for "Device Provisioning," making sure that every physical asset is correctly registered as an `Asset` record in Salesforce before it attempts to authenticate.

## Recommended Remediation

Go to the Connected App OAuth Settings, select the checkbox for "Enable Asset Tokens," and configure the Asset Token Handler (Apex) to validate the incoming device claims.

## Security Health Review Guidance

Security Health Review identifies Asset Tokens as the gold standard for "Device-as-a-User" security, moving organizations away from shared service accounts toward a unique, verifiable identity for every physical endpoint.

#### See Also

- [OAuth 2.0 Asset Token Flow for Securing Connected Devices](https://help.salesforce.com/s/articleView?id=xcloud.remoteaccess_oauth_asset_token_flow.htm&type=5&language=en_US)