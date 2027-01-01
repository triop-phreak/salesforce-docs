---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2c7c529d2096b6199e80a9a35e1325c09b2484bc87c764423eaa574ecae02553
title: "Supported SSO Scenarios: Salesforce as Identity Provider Control (OpenID Connect or SAML)"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/shr_sso_scenarios_salesforce_as_the_identity_provider.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.shr_sso_scenarios_salesforce_as_the_identity_provider.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ac9792a2a9195f393207c3337bb4acd18d7188ed1a7274d04fa974dadf4bd758
description: Allows Salesforce to act as the central identity authority for authenticating users to downstream applications.
products:
  - Security
release: "264"
---
# Supported SSO Scenarios: Salesforce as Identity Provider Control (OpenID Connect or SAML)

Allows Salesforce to act as the central identity authority for authenticating users to downstream applications.

## Control Name

Salesforce as Identity Provider for Applications

## Control Overview

Allows Salesforce to act as the central identity authority for authenticating users to downstream applications.

## Description

Salesforce authenticates users to external service providers or internal applications using SAML or OpenID Connect.

## Recommended Configuration

Configure Salesforce as an identity provider (IdP) with MFA, high-assurance session policies, and consistent authentication enforcement for all relying parties.

## Security Impact

Makes sure authentication controls and MFA enforcement are consistent across integrated systems.

## Business Impact

Improves identity governance and reduces risk from fragmented authentication models.

## Security Risk If Not Configured

Inconsistent authentication enforcement and lack of MFA across downstream applications.

## Threat Scenarios

Unauthorized access to connected applications, session misuse, inconsistent identity validation.

## Estimated CVSS Score Range

High (7.0–8.9).

## Risk Impact Considerations

Impact increases with the number of downstream applications relying on Salesforce identity.

## Higher Risk When

Downstream apps authenticate independently or MFA is not enforced at the Salesforce login layer.

## Low Risk When

Salesforce enforces MFA and session assurance consistently across all relying parties.

## Business and Integration Considerations

Common in hub-and-spoke identity architectures and internal SaaS ecosystems.

## Security Health Review Guidance

Security Health Review flags missing IdP configurations and highlights inconsistent identity propagation risks.

## Who Is Impacted

Users accessing third-party or internal applications through Salesforce identity.

#### See Also

- [Salesforce as Service Provider and Identity Provider for SSO](https://help.salesforce.com/s/articleView?id=xcloud.sso_sfdc_both_sp_idp.htm&release=264.0.0&type=5 "Depending on your authentication needs, you can create an identity provider chain, configure SAML single sign-on (SSO) across multiple orgs or Experience Cloud sites, or use the predefined Salesforce authentication provider. If you want users to log in to Salesforce from a third-party identity provider and immediately have access to a client app, set up an identity provider chain. If you want users to access several orgs or sites with one set of credentials, set up SAML SSO between multiple orgs or sites. You can also set up SSO between two orgs with the Salesforce authentication provider, which authenticates users and authorizes access to protected data.")