---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c51b8f3fbf46b9b5612a177f824f98535f0736a49a11f8558efe32be2a3df7e9
title: Shield Platform Encryption (Add-On) Encryption Policy - Enable Opt Out Key Derivation and BYOK
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/shr_shield_platform_encryption_add_on_encryption_policy_enable_opt_out_key_derivation_and_byok.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.shr_shield_platform_encryption_add_on_encryption_policy_enable_opt_out_key_derivation_and_byok.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5b41af0bb65edf5080a59c35df2c4886a70df0fe8015519237e157773431a1e6
description: Using Bring Your Own Key (BYOK) feature as final data encryption key to encrypt sensitive data.
products:
  - Security
release: "264"
---
# Shield Platform Encryption (Add-On) Encryption Policy - Enable Opt Out Key Derivation and BYOK

Using Bring Your Own Key (BYOK) feature as final data encryption key to encrypt sensitive data.

## Control Name

Shield Platform Encryption Policy - Salesforce Managed Keys - Probabilistic Tenant Secret

## Recommended Configuration

In Encryption Settings, in the Advanced Encryption Settings upload your own key and opt out key derivation. Configure, and use your own key that is managed in your KMS to encrypt Fields, Files and Attachments and Event Bus Data.

Setup>Encryption Settings>Advanced Encryption Settings>Enable Allow BYOK to Opt-Out Key Derivation.

Setup>Key Management>Key Type>Bring Your Own Key>Deselect Use Salesforce Key Derivation>Upload Your Key.

## Control Overview

Using BYOK feature as final data encryption Key to encrypt sensitive data.

## Security Risk If Not Configured

Unauthorized employees may be able to view sensitive PII (Personally Identifiable Information) when encryption is not enabled, and exposed keys may lead to ineffective encryption control. By rotating keys regularly (for example, every year), a leaked key only grants access to specific data. The rest of your data remains safe under different keys.

## Threat Scenarios

Without Encryption Key Management, exposed keys can be used by threat actors to gain access to encrypted sensitive data.

## Estimated CVSS Score Range

High (7.0–8.9).

## Risk Impact Considerations

Depending on the sensitive data stored in the platform and regulatory requirements that the company must comply with.

## Higher Risk When

Encryption is not enabled and keys are not rotated or exposed to many users and external applications.

## Low or No Risk When

This control can be considered low risk when one or more of the following are implemented:

- Uses Salesforce Generated Keys
- Access to keys is restricted by using MFA

## Business and Integration Considerations

Customers should evaluate the business justification for managing keys to encrypt data.

## Recommended Remediation

Depending on the requirement, enable Key Encryption Management that aligns with company policy and compliance requirements, either Salesforce Managed Keys or Bring Your Own Keys.

## Security Health Review Guidance

N/A - Currently not inspected by the Security Health Review tool.

#### See Also

- [Opt Out of Key Derivation with BYOK](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_byok_opt_out_derivation.htm&type=5&language=en_US)