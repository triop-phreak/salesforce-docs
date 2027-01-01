---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7c69e32de5e93fd8a7b3e83db4715fff175597926aebb05687ef59200549d68b
title: Shield Platform Encryption (Add-On) Encryption Policy - Salesforce Managed Keys
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/shr_shield_platform_encryption_add_on_encryption_policy_salesforce_managed_keys.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.shr_shield_platform_encryption_add_on_encryption_policy_salesforce_managed_keys.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0faaf724b7c6c8c7e04dd4c33bddb796f64187c9494d8a6494dd653dafcced44
description: Enable Tenant Secrets and rotate periodically.
products:
  - Security
release: "264"
---
# Shield Platform Encryption (Add-On) Encryption Policy - Salesforce Managed Keys

Enable Tenant Secrets and rotate periodically.

## Control Name

Shield Platform Encryption Policy - Salesforce Managed Keys - Probabilistic Tenant Secret

## Recommended Configuration

On the Shield Platform Encryption Settings Setup page, in the Encryption Policy section, turn on **Generate Initial Probabilistic Tenant Secret**.

Configure, and turn Probabilistic Tenant Secret and use the resulting Fields and Files tenant secret to encrypt fields, files, and attachments.

## Control Overview

Enable Tenant Secrets and rotate periodically.

## Security Risk If Not Configured

Unauthorized employees may be able to view sensitive PII (Personally Identifiable Information) when encryption is not enabled, and exposed keys may lead to ineffective encryption control. By rotating keys regularly (for example, every year), a leaked key only grants access to specific data. The rest of your data remains safe under different keys.

## Threat Scenarios

Without Encryption Key Management, an exposed key can be used by threat actors to gain access to encrypted sensitive data.

## Estimated CVSS Score Range

Critical (9.0–10.0).

## Risk Impact Considerations

Depending on the sensitive data stored in the platform and regulatory requirements that the company must comply with.

## Higher Risk When

Encryption is not enabled and keys are not rotated or exposed to many users and external applications.

## Low or No Risk When

This control can be considered low risk when one or more of the following are implemented:

- Uses Your Own Encryption Key with External Key Management.
- Access to keys is restricted by using MFA

## Business and Integration Considerations

Customers should evaluate the business justification for managing keys to encrypt data.

## Recommended Remediation

Depending on the requirement, enable Key Encryption Management that aligns with company policy and compliance requirements, either Salesforce Managed Keys or Bring Your Own Keys.

## Security Health Review Guidance

N/A - Currently not inspected by the Security Health Review tool.

#### See Also

- [Generate a Tenant Secret with Salesforce](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_ui_setup.htm&type=5&language=en_US)
- [Rotate Your Encryption Key Material](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_rotate_keys.htm&type=5&language=en_US)