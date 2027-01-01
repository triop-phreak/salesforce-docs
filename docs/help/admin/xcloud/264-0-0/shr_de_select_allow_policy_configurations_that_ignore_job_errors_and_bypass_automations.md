---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c93f1e3d8b688d510c8a5a3e614cdee960afaca7ffc80752aba3c68a9020e4ab
title: Deselect Allow Policy Configurations That Ignore Job Errors and Bypass Automations Control
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/shr_de_select_allow_policy_configurations_that_ignore_job_errors_and_bypass_automations.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.shr_de_select_allow_policy_configurations_that_ignore_job_errors_and_bypass_automations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c67f83ec6f53cdfa86824bb3e4e85625e489d4be24a71b2a4fa9f5671a89af7d
description: Enforces error handling and automation triggers during Data Management Policy execution, preventing silent failures or skipped workflows that could leave data in inconsistent states.
products:
  - Security
release: "264"
---
# Deselect Allow Policy Configurations That Ignore Job Errors and Bypass Automations Control

Enforces error handling and automation triggers during Data Management Policy execution, preventing silent failures or skipped workflows that could leave data in inconsistent states.

## Control Name

Data Management Policy Settings (De-select 'Allow policy configurations that ignore job errors and bypass automations').

## Control Overview

Enforces error handling and automation triggers during Data Management Policy execution, preventing silent failures or skipped workflows that could leave data in inconsistent states.

## Description

When deselected, policy jobs halt on errors (for example, validation failures, governor limits) and respect automation rules (flows, processes, triggers), ensuring data integrity and auditability across bulk operations.

## Recommended Configuration

De-select 'Allow policy configurations that ignore job errors and bypass automations' in Setup>Data Management Policy Settings to mandate full error reporting and workflow execution for all policies.

## Security Impact

Provides visibility into policy failures, preserves automation-based access controls/consent checks, and prevents incomplete data masking/deletion that exposes PII.

## Business Impact

Maintains data quality through enforced validations, reduces remediation costs from partial job failures, and supports compliant automation chains for retention/consent.

## Security Risk If Not Configured

Bypass of data job error automations enables silent continuation of flawed policies, masking compliance gaps, or data exposure.

## Threat Scenarios

Misconfigured data management policies fail to enforce consent and data handling requirements, creating regulatory violations and user privacy breaches.

## Estimated CVSS Score Range

High (7.0–8.9).

## Risk Impact Considerations

Impact scales with policy volume and data sensitivity; test automation compatibility before enabling to avoid false positives blocking legitimate jobs.

## Higher Risk When

Complex automations on high-volume objects (for example, Contacts with consent flows), delegated policy management, or scheduled bulk jobs without monitoring.

## Low Risk When

Simple policies on small datasets, admin-only execution, combined with Event Monitoring for job outcome alerts.

## Security Health Review Guidance

Select depending on the use case.

## Who Is Impacted

Policy admins, automation developers (Flow /Process Builder), data stewards monitoring job outcomes, and compliance teams auditing execution logs.

#### See Also

- [Bypass Automations in Object Policy](https://help.salesforce.com/s/articleView?id=xcloud.bypass_automations_object_policy.htm&type=5&language=en_US)