---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a68006f93601bbb3d20ca514b3bd824e7b5aef52fe3811ae72f76f7499524830
title: API-Only Access Control
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/shr_api_only_access.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.shr_api_only_access.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8e8288f8554687e9801480eec5d9404817b406075745b0e67cde953012e29eb5
description: Restricts system identities, such as integration users, to programmatic access only, enforcing the principle of least privilege for all external integrations.
products:
  - Security
release: "264"
---
# API-Only Access Control

Restricts system identities, such as integration users, to programmatic access only, enforcing the principle of least privilege for all external integrations.

## Control Name

API Only Access

## Control Overview

Restricts system identities, such as integration users, to programmatic access only, enforcing the principle of least privilege for all external integrations.

## Description

Prevents integration service accounts from accessing the Salesforce UI and limits their scope to specific API calls through dedicated licenses and profiles.

## Recommended Configuration

Enable the Integration User with the "API Only User" permission to restrict access only for API connections.

## Security Impact

Eliminates the risk of UI-based phishing, credential reuse for manual data theft, and lateral movement by isolating system-level permissions from human user access.

## Business Impact

Supports continuous uptime for business-critical connections by decoupling system access from individual employee lifecycles and passwords.

## Security Risk If Not Configured

Excessive permissions to integration user increases the risk of unauthorized access to sensitive data, and unintended exposure to unauthorized users.

## Threat Scenarios

Credential stuffing, unauthorized manual login by attackers, and unauthorized data exfiltration.

## Estimated CVSS Score Range

Critical (9.0–10.0).

## Risk Impact Considerations

Risk increases for orgs with many integration users, or access to sensitive business processes.

## Higher Risk When

API only access is not enabled, allowing wider permissions to integration users.

## Low Risk When

Restricted or no usage of APIs, with stricter access controls to integration users.

## Business and Integration Considerations

Requires coordination with business users to make sure that there are no implications of using accounts for API only access.

## Security Health Review Guidance

Security Health Review identifies integration users that are not enabled for API only access.

## Who Is Impacted

Internal employees, administrators, developers, and workforce users accessing Salesforce directly.