---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d186aec3d4d1c5315f7a8d0dc30e8ab2913712dd7279ec245a393842011bc80a
title: Flow Builder Setup Control
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/shr_flow_builder_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.shr_flow_builder_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e469524862cc09e8be93d70a33045c70fb5d8a6a19b73b057951ff90cb78f2aa
description: Configures Flow execution context to enforce sharing rules and user permissions, preventing automated workflows from bypassing org security model and accessing unauthorized data.
products:
  - Security
release: "264"
---
# Flow Builder Setup Control

Configures Flow execution context to enforce sharing rules and user permissions, preventing automated workflows from bypassing org security model and accessing unauthorized data.

## Control Name

Flow Builder Setup

## Control Overview

Configures Flow execution context to enforce sharing rules and user permissions, preventing automated workflows from bypassing org security model and accessing unauthorized data.

## Description

Flow Builder offers three execution modes: User Context (respects running user's permissions/sharing), System Context with Sharing (system runs with sharing enforced), and System Context without Sharing (bypasses all sharing/FLS); critical setting for data protection in automations.

## Recommended Configuration

In Flow Builder Advanced Setup, set Flows as User Context or System Context with Sharing. System Context without Sharing is not recommended.

## Security Impact

Requires automated processes to respect the same field-level security (FLS), object permissions, and sharing rules as interactive users, preventing privilege escalation through workflows.

## Business Impact

Maintains a consistent security model across manual and automated processes. Avoids rework from Flows accessing data users shouldn't see. Supports compliance audits showing uniform enforcement.

## Security Risk If Not Configured

Lack of user or system context with sharing in Flow Builder setup enables Flows to bypass security controls, exposing sensitive data through automation.

## Threat Scenarios

Higher risk of exposing sensitive data or allowing unauthorized actions through automation such as scheduled Flows harvesting PII across sharing boundaries, screen flows showing restricted records to unauthorized users, or record-triggered flows creating unauthorized child records.

## Estimated CVSS Score Range

High (7.0–8.9).

## Risk Impact Considerations

Every Flow must be individually reviewed; existing Flows may break when changing from "without sharing"; test thoroughly in the sandbox before bulk updates.

## Higher Risk When

Complex sharing model (role/territory/owner-based), external/Community users, heavy Flow automation replacing Apex triggers, or Flows handling PII/financial data.

## Low Risk When

Simple public read-only Flows, internal users with uniform permissions, Flows only creating internal system records with no user data access.

## Business and Integration Considerations

Audit all existing Flows before changing context. Use Flow definition reports to identify "without sharing" Flows. Migrate gradually to avoid breaking critical automations.

## Security Health Review Guidance

Strongly recommended.

## Who Is Impacted

Flow developers, Salesforce admins managing automations, security architects reviewing automation security, end users relying on sharing rules for data protection.

#### See Also

- [Flow Distribution in System Mode](https://help.salesforce.com/s/articleView?id=platform.flow_distribute_system_mode.htm&type=5&language=en_US)