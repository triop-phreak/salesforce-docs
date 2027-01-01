---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e5262d299430793dd65c411084d09d1625ce2fe9edfd2458e2d6eab293f09bce
title: "Manage Connect Apps: Allow Creation of Connected Apps - Off Control"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/shr_manage_connect_apps_allow_creation_of_connected_apps_off.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.shr_manage_connect_apps_allow_creation_of_connected_apps_off.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2ecf785e5d134321a78e8fd3cc96b8b1446040c7367e6351795bd4695085e183
description: This security setting globally disables the organizational capability to define, register, or deploy new OAuth-enabled Connected Apps across all interfaces.
products:
  - Security
release: "264"
---
# Manage Connect Apps: Allow Creation of Connected Apps - Off Control

This security setting globally disables the organizational capability to define, register, or deploy new OAuth-enabled Connected Apps across all interfaces.

## Control Name

Connected Apps: Manage Connected Apps: Allow creation of connected apps - Off

## Recommended Configuration

Allow creation of connected apps - Off.

## Control Overview

This security setting globally disables the organizational capability to define, register, or deploy new OAuth-enabled Connected Apps across all interfaces, including the User Interface and the Metadata API.

## Security Risk If Not Configured

Unrestricted creation of Connected Apps leads to unauthorized data sharing with personal applications, resulting in significant corporate data loss through unvetted and unmanaged integration endpoints.

## Threat Scenarios

An internal actor creates a custom connected app to link the production environment to a non-compliant third-party tool, inadvertently synchronizing sensitive customer records to an insecure external database.

## Estimated CVSS Score Range

High (7.0–8.9).

## Risk Impact Considerations

Failure to restrict application creation facilitates the bypass of formal security reviews and architectural oversight, establishing permanent and unmonitored data conduits that can be exploited for exfiltration.

## Higher Risk When

When users possess broad object-level permissions or when the company lacks automated monitoring to alert on the registration of new OAuth consumer credentials.

## Low Risk When

If the org enforces a strict allowlist of approved redirect URIs and requires all API traffic to originate from specific, corporately managed network ranges.

## Business and Integration Considerations

Enabling this global block prevents the local registration of legacy frameworks, requiring a strategic pivot toward the External Client App framework to ensure compatibility as Connected Apps reach their eventual end of support.

## Recommended Remediation

Navigate to the OAuth and OpenID Connect Settings in Setup and deselect the checkbox that allows users to create connected apps to enforce a global block on new app registrations. Note: from Spring ‘26, this setting is disabled by default.

## Security Health Review Guidance

Security Health Review identifies the restriction of self-service application creation as a strongly recommended standard to prevent the proliferation of unmanaged software and make sure that all data-sharing interfaces are subject to centralized security governance.

#### See Also

- [Salesforce Platform: New Connected Apps Can No Longer Be Created in Spring '26](https://help.salesforce.com/s/articleView?id=005228017&type=1&language=en_US)