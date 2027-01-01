---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 99ae8e01e1d67650ce93199690893f6590aa2b4a5578457489aec3597e2a148b
title: Shield Platform Encryption (Add-On) Encryption Policy - Restrict Access to Encryption Policy Settings
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/shr_shield_platform_encryption_add_on_encryption_policy_restrict_access_to_encryption_policy_settings.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.shr_shield_platform_encryption_add_on_encryption_policy_restrict_access_to_encryption_policy_settings.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d512fe559acf8d6bdb36fc8c95258740312f3dff9238c9cea2c5f3c3f0437669
description: Periodic review of encryption-related permissions.
products:
  - Security
release: "264"
---
# Shield Platform Encryption (Add-On) Encryption Policy - Restrict Access to Encryption Policy Settings

Periodic review of encryption-related permissions.

## Control Name

Shield Platform Encryption Policy - Restrict Access to Encryption Policy Settings

## Recommended Configuration

On the Shield Platform Encryption Settings Setup page, in the Advanced Encryption Settings section, turn on **Restrict Access to Encryption Policy Settings**.

Periodically review and ensure the following encryption related permissions are assigned appropriately to users in alignment with policy:

- Manage Encryption Keys
- Customize Application
- View Setup and Configuration
- Manage Certificates

## Control Overview

Periodic review of encryption-related permissions.

## Security Risk If Not Configured

Unauthorized employees may be able to view an encryption setup that leads to secrets leaked that allows unauthorized access to encrypted sensitive PII (Personally Identifiable Information).

## Threat Scenarios

Without Encryption Key Management, exposed encryption setup data can be used by threat actors to gain access to encrypted sensitive data.

## Estimated CVSS Score Range

Critical (9.0–10.0).

## Risk Impact Considerations

Depending on the sensitive data stored in the platform and regulatory requirements that the company must comply with.

## Higher Risk When

No periodic governance control is in place to review the encryption-related permissions and users are broadly assigned with Customize Application permission.

## Low or No Risk When

This control can be considered low risk when one or more of the following are implemented:

- All permissions related to encryption are restricted
- Access to keys is restricted by using MFA

## Business and Integration Considerations

Customers should evaluate the business justification for user access to profiles that manage keys or view setup related to encryption.

## Recommended Remediation

Periodically review each of the encryption-related permissions to make sure that they are assigned to the right users.

## Security Health Review Guidance

N/A - Currently not inspected by the Security Health Review tool.

#### See Also

- [Which User Permissions Does Shield Platform Encryption Require](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_permissions.htm&type=5&language=en_US)