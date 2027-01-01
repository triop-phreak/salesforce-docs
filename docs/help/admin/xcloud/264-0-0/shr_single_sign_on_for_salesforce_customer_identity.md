---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 33d98c580ef52622b620eba6c20d267a006049565d53d0e281302aa9fea3a6ef
title: Single Sign-On for Salesforce Customer Identity Control
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/shr_single_sign_on_for_salesforce_customer_identity.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.shr_single_sign_on_for_salesforce_customer_identity.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 340a98b9cecb541672ff1417c612b5c09976d2e7c23338ae81c6f1633c0a3390
description: This enables Federated Authentication (SAML or OpenID Connect), allowing customers to use a single, trusted set of credentials from an external identity provider (IdP) to access multiple Salesforce sites and integrated applications.
products:
  - Security
release: "264"
---
# Single Sign-On for Salesforce Customer Identity Control

This enables Federated Authentication (SAML or OpenID Connect), allowing customers to use a single, trusted set of credentials from an external identity provider (IdP) to access multiple Salesforce sites and integrated applications.

## Control Name

Single Sign-On (SSO) for Salesforce Customer Identity

## Recommended Configuration

With SSO for Salesforce Customer Identity, users can log in to multiple applications with one set of credentials.

## Control Overview

This enables Federated Authentication (SAML or OpenID Connect), allowing customers to use a single, trusted set of credentials from an external IdP to access multiple Salesforce sites and integrated applications.

## Security Risk If Not Configured

Users are forced to manage unique passwords for every individual application, leading to poor password hygiene (reuse) and making it impossible for the company to enforce a single, unified MFA policy across the entire digital ecosystem.

## Threat Scenarios

An attacker successfully runs a credential-stuffing attack on a user's weaker, non-SSO account and uses those leaked credentials to gain entry to the Salesforce portal because the account wasn't protected by the centralized security controls of a master IdP.

## Estimated CVSS Score Range

Critical (9.0–10.0).

## Risk Impact Considerations

Without a central authentication link, a security gap is created where revoking access in your main system fails to deactivate the corresponding Salesforce account, allowing former employees or partners to retain unauthorized access to sensitive company data after their departure.

## Higher Risk When

"Password Never Expires" is enabled for local Salesforce users or when the company lacks a centralized way to detect anomalous login patterns across different platforms.

## Low Risk When

if the company enforces Salesforce-native MFA and strict Password Complexity Policies for all local accounts to compensate for the lack of a centralized Identity Provider.

## Business and Integration Considerations

Requires integration with customer-facing IdPs. Implementing SSO requires technical alignment on "Just-in-Time" (JIT) provisioning logic to make sure that user records are created or updated correctly in Salesforce without manual intervention during the first login.

## Recommended Remediation

Navigate to Single Sign-On Settings in Setup, create a SAML or Auth. Provider configuration, and link it to your site's Login & Registration settings to enable the SSO button.

## Security Health Review Guidance

Security Health Review prioritizes central identity management. SSO for portals allows you to apply enterprise-grade security checks, like MFA and conditional access, to your external users while reducing the friction of manual password management.

#### See Also

- [Single Sign-on for Salesforce Customer Identity](https://help.salesforce.com/s/articleView?language=en_US&id=xcloud.external_identity_single_sign_on_use_cases.htm&type=5)