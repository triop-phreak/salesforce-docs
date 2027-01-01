---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d27c79deeaa4d3651e7ea8bcc6b4888c08e932fabdb7f719ab51e133c90460aa
title: Salesforce Backup and Recover (Add-On) - Anonymize Control
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/shr_salesforcebackup_and_recover_add_on_anonymize.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.shr_salesforcebackup_and_recover_add_on_anonymize.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b4ea938f302b56901fa9e22f9ef59557d61a2d6c3fcc29f5e6a8ef6c86fd7ac5
description: Safeguard sensitive information by creating custom templates that mask sensitive data fields, such as phone numbers and addresses.
products:
  - Security
release: "264"
---
# Salesforce Backup and Recover (Add-On) - Anonymize Control

Safeguard sensitive information by creating custom templates that mask sensitive data fields, such as phone numbers and addresses.

With Anonymize, you can mask data when sharing sandbox data with other product teams for development, testing, or training. You can also populate empty fields with unique synthetic data. Anonymizing data reduces risk and helps your company adhere to compliance and privacy regulations.

## Control Name

Salesforce Backup and Recover (Add-On) - Anonymize

## Control Overview

Anonymize feature within Salesforce Backup and Recover (or integrated Anonymize app) masks sensitive PII in sandbox backups/restores, replacing real data with fake values to protect privacy during testing and development while preserving data structure for functional validation.

## Description

Uses custom templates to select objects/fields (for example, names, emails, SSNs) and apply masking rules like randomization, fixed generics (for example, "123 Main St"), or blanking. Runs as jobs on sandboxes post-refresh or during seeding from production backups, to support compliance without data exposure.

## Recommended Configuration

Anonymize Fields with sensitive data in Sandbox.

## Security Impact

Prevents PII leakage in non-production environments shared with developers/consultants, enforces data minimization, and maintains referential integrity for testing automations/validation rules.

## Business Impact

Enables safe sandbox usage for agile development, reduces compliance audit scope by isolating prod data, and accelerates dev cycles without privacy risks or third-party data exposure costs.

## Security Risk If Not Configured

Failure to anonymize sensitive backup data for privacy leads to PII exposure in sandboxes accessible by devs, contractors, or breached non-prod orgs, risking GDPR/HIPAA fines.

## Threat Scenarios

Weak data protection and privacy controls fail to enforce consent requirements and data handling policies, creating regulatory compliance violations and exposure.

## Estimated CVSS Score Range

High (7.0–8.9).

## Risk Impact Considerations

Scales with PII volume in backups; critical for orgs with Health Cloud, PHI, or high churn; integrates with Shield for encrypted backups but requires post-restore masking.

## Higher Risk When

Frequent full-copy sandboxes, external dev teams, no Field-Level Security on sensitive fields, or backups including attachments with embedded PII.

## Low Risk When

Developer-only sandboxes with IP restrictions, minimal PII objects excluded from backups, combined with Salesforce Shield Event Monitoring for access logs.

## Business and Integration Considerations

Test templates in partial copy sandboxes first.

## Security Health Review Guidance

Strongly recommended.

## Who Is Impacted

Salesforce admins managing sandboxes or backups, dev teams testing in non-prod, compliance officers auditing data flows, and third-party integrators accessing test environments.

#### See Also

- [Anonymize Overview](https://help.salesforce.com/s/articleView?id=platform.anonymize_o.htm&type=5&language=en_US)