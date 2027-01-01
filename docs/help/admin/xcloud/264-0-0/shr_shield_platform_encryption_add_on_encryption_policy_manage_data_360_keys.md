---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 11ba0bd087e20aeb4cb1e3d07aa052df0acaf19c969ed36c4216c8e12ee4ff87
title: Shield Platform Encryption (Add-On) Encryption Policy - Manage Data 360 Keys
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/shr_shield_platform_encryption_add_on_encryption_policy_manage_data_360_keys.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.shr_shield_platform_encryption_add_on_encryption_policy_manage_data_360_keys.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 58c9ef14254f80e5e114d9589a6d09d4f2046b5ecb06ab54470768691b20026f
description: Enable Data 360 encryption and manage the keys.
products:
  - Security
release: "264"
---
# Shield Platform Encryption (Add-On) Encryption Policy - Manage Data 360 Keys

Enable Data 360 encryption and manage the keys.

## Control Name

Shield Platform Encryption Policy - Manage Data 360 Keys

## Recommended Configuration

Turn on the Manage Data 360 keys and rotate periodically:

Setup>Encryption Settings>Enable Manage Data Cloud Keys/Allow External key Management.

Setup>Encryption Settings>Key Management>Root Key Inventory-Data Cloud-Details>Edit Description.

## Control Overview

Enable Data 360 Encryption and Manage The Keys.

## Security Risk If Not Configured

Inability to control the chain of keys that encrypt your data.

## Threat Scenarios

Incompliance with internal policies or regulatory requirement that requires control of the chain of keys that encrypts your organization data.

## Estimated CVSS Score Range

Critical (9.0–10.0).

## Risk Impact Considerations

Depending on the sensitive data stored in the platform and regulatory requirements that the company must comply with.

## Higher Risk When

Data in Data 360 is subject to regulatory compliance requirements.

## Low or No Risk When

This control can be considered low risk when one or more of the following are implemented:

- No prescription regulatory compliance requirement

## Business and Integration Considerations

Customers should evaluate the business justification for user access to profiles that manage keys or view setup related to encryption.

## Recommended Remediation

Manage Data Cloud Keys and rotate periodically.

## Security Health Review Guidance

N/A - Currently not inspected by the Security Health Review tool.

#### See Also

- [Encrypt Data 360 with Customer-Managed Root Keys](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_enable_pe_for_data_cloud.htm&type=5&language=en_US)