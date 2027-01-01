---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dc9276ac90f9d84f0772de40c4bf19121da046ef235a37b7a06cc982957d30e0
title: Shield Platform Encryption (Add-On) Encryption Policy - Enable Encryption on Supported Features
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/shr_shield_platform_encryption_add_on_encryption_policy_enable_encryption_on_supported_features.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.shr_shield_platform_encryption_add_on_encryption_policy_enable_encryption_on_supported_features.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e7ca81fc398e13de5f39531df0a8a48670ef54a9699631f18a4d5429b94cfaa2
description: Enable encryption in the supported features.
products:
  - Security
release: "264"
---
# Shield Platform Encryption (Add-On) Encryption Policy - Enable Encryption on Supported Features

Enable encryption in the supported features.

## Control Name

Shield Platform Encryption Policy - Enable Encryption on Supported Features

## Recommended Configuration

Enable encryption in the following features as an extra layer of security to the information that users share in there:

- Chatter (Setup>Encryption Settings>Advanced Encryption Settings>Enable Encrypt Chatter)
- Search Index (Setup>Platform Encryption>Key Management>Search Index>Generate Tenant Secret; Setup>Encryption Settings>Encryption Policy>Enable Encrypt Search Indexes)
- CRMA (Setup>Platform Encryption>Key Management>Analytics>Generate a tenant secret; Setup>Encryption Settings>Encryption Policy>Enable Encrypt CRM Analytics)
- Event Bus Data (Setup>Platform Encryption>Key Management>Event Bus>Generate a tenant secret; Setup>Encryption Settings>Encryption Policy>Enable Encrypt Change Data Capture Events and Platform Events)
- Files and Attachments (Setup>Encryption Settings>Encryption Policy>Enable Encrypt Files and Attachments)

## Control Overview

Enable encryption in the supported features.

## Security Risk If Not Configured

Unauthorized employees may be able to view sensitive PII (Personally Identifiable Information) data in the platform.

## Threat Scenarios

Unauthorized gained access to confidential data that is processed by other features, such as dashboard or reporting.

## Estimated CVSS Score Range

Critical (9.0–10.0).

## Risk Impact Considerations

Depending on the sensitive data stored in the platform and regulatory requirements that the company must comply with.

## Higher Risk When

Sensitive data is broadly used in attachments, CRMA, Chatter.

## Low or No Risk When

This control can be considered low risk when one or more of the following are implemented:

- Database Encryption Is Enabled
- Sensitive Data is only stored in a restricted field that is encrypted

## Business and Integration Considerations

Customers should evaluate the business justification for user access to profiles that manage keys or view setup related to encryption.

## Recommended Remediation

Enable encryption for supported features to secure sensitive data in the features.

## Security Health Review Guidance

N/A - Currently not inspected by the Security Health Review tool.

#### See Also

- [Encrypt New Files and Attachments](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_enable_files_attachments.htm&type=5&language=en_US)
- [Encrypt Search Index With Tenant Secret](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_search_encryption_enable.htm&type=5&language=en_US)
- [Encrypt CRM Analytics](https://help.salesforce.com/s/articleView?language=en_US&id=xcloud.security_pe_analytics_enable.htm&type=5)
- [Encrypt Event](https://help.salesforce.com/s/articleView?language=en_US&id=xcloud.security_pe_eventbus_enable.htm&type=5)
- [Bus Data](https://help.salesforce.com/s/articleView?language=en_US&id=xcloud.security_pe_eventbus_enable.htm&type=5)
- [Encrypt Chatter](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_chatter.htm&type=5&language=en_US)