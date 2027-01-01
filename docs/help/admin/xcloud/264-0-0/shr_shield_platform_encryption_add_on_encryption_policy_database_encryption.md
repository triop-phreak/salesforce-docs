---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: abc9d5c6f6d9c4860e44d0e4859b4c229799c41f63b634748ac4f30279dd707c
title: Shield Platform Encryption (Add-On) Encryption Policy - Database Encryption
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/shr_shield_platform_encryption_add_on_encryption_policy_database_encryption.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.shr_shield_platform_encryption_add_on_encryption_policy_database_encryption.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 355121ca4acfd666c706bf0690ad7656ab3ce967e92f7b9a964f3ac6b9eadd43
description: Enable Tenant Secrets and rotate periodically.
products:
  - Security
release: "264"
---
# Shield Platform Encryption (Add-On) Encryption Policy - Database Encryption

Enable Tenant Secrets and rotate periodically.

## Control Name

Shield Platform Encryption Policy - Encrypt The Transactional Database

## Recommended Configuration

On the Shield Platform Encryption Settings Setup page, in the Encryption Policy section, turn on **Encrypt The Transactional Database**.

## Control Overview

Enable Tenant Secrets and rotate periodically.

## Security Risk If Not Configured

Exposed sensitive data through database files.

## Threat Scenarios

Threat actors that gained access to the running file system and copied off the database files will be able to read the data.

## Estimated CVSS Score Range

Critical (9.0–10.0).

## Risk Impact Considerations

Depending on the sensitive data stored in the platform and regulatory requirements that the company must comply with.

## Higher Risk When

Encryption is not enabled and keys are not rotated or exposed to many users and external applications.

## Low or No Risk When

This control can be considered low risk when one or more of the following are implemented:

- Uses Field Level Encryption to Encrypt Sensitive Data Prior to be stored in database

## Business and Integration Considerations

Customers should evaluate the business justification for encrypting the data at the field level or database.

## Recommended Remediation

Enable the Database Encryption and Field Level Encryption and rotate the encryption keys periodically.

## Security Health Review Guidance

N/A - Currently not inspected by the Security Health Review tool.

#### See Also

- [Setup Database Encryption](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_tle_set_up_database_encryption.htm&type=5&language=en_US)