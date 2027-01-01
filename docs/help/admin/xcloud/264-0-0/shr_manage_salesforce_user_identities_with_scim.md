---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 251b7c291e4f87d5a11b6d95d41ce4149fed940de507e790c36b199367b08509
title: Manage Salesforce User Identities with SCIM Control
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/shr_manage_salesforce_user_identities_with_scim.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.shr_manage_salesforce_user_identities_with_scim.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c854104a632f37c2d22fe78a1c52c187d917f04fb4b1cfe68505025d04650192
description: Managing Salesforce user identities with SCIM (System for Cross-domain Identity Management) helps to automate the entire user lifecycle.
products:
  - Security
release: "264"
---
# Manage Salesforce User Identities with SCIM Control

Managing Salesforce user identities with SCIM (System for Cross-domain Identity Management) helps to automate the entire user lifecycle.

## Control Name

Manage Salesforce User Identities with SCIM

## Recommended Configuration

Provision and manage Salesforce user identities across systems with the open standard System for Cross-Domain Identity Management (SCIM). Edit and manage Salesforce user properties using REST API operations.

## Control Overview

Managing Salesforce user identities with SCIM (System for Cross-domain Identity Management) helps to automate the entire user lifecycle—creation, updates, and deactivation—directly from a centralized Identity Provider (IdP). This ensures that user access is synchronized in real-time with the company’s source of truth, effectively eliminating the risk of orphaned accounts by instantly revoking Salesforce access the moment a user is disabled in the central directory.

## Security Risk If Not Configured

Incorrectly configured SCIM setup, increases the risk of incorrect user provisioning and deprovisioning, leading to persistent access to sensitive CRM data. This mismatch between the identity provider and Salesforce creates high-risk orphaned accounts that can be easily exploited for unauthorized data exfiltration or used by former employees to access proprietary information undetected.

## Threat Scenarios

Improperly configured SCIM, allowing orphaned Salesforce accounts to remain active and accessible. Threat actor then logs in from a personal device to export entire customer lists and proprietary sales data before the IT team can manually deactivate the "orphaned" account.

## Estimated CVSS Score Range

High (7.0–8.90).

## Risk Impact Considerations

Risk severity depends on the user population size, access privileges granted upon login.

## Higher Risk When

User identity verification is not in place (MFA or others) Session is not configured with session controls to limit session, which include:

- Ineffective Session Timeout Policy
- Overly Permissive Access Scope

## Low or No Risk When

This control can be considered low risk when one or more of the following are implemented:

- MFA Enforcement or identity verification is in place: MFA is enforced for Salesforce users
- IP Login Restriction at the network layer: IP Login restriction for users with privileges to modify the setup
- SSO Enforcement: All profiles are configured with SAML SSO

## Business and Integration Considerations

Customers should evaluate entry points of their users endpoints and what data each user profile is exposed to.

## Recommended Remediation

Set up login IP ranges for each profiles in the org.

## Security Health Review Guidance

Security Health Review identifies the platform configuration related to IP ranges. Setup of IP ranges can be configured via the network setup or the org (Trusted IP ranges) or via the profile level (Login IP ranges).

#### See Also

- [Manage Salesforce User Identity with SCIM](https://help.salesforce.com/s/articleView?id=xcloud.identity_scim_overview.htm&type=5&language=en_US)