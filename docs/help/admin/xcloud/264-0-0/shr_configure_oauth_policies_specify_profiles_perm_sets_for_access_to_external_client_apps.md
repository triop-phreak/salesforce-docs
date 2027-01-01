---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5d297842e1be22413a9b1d98bae00e8e6e281df5343d8a890763810acc785cfb
title: "Configure OAuth Policies: Specify Profiles/Perm Sets for Access to External Client Apps Control"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/shr_configure_oauth_policies_specify_profiles_perm_sets_for_access_to_external_client_apps.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.shr_configure_oauth_policies_specify_profiles_perm_sets_for_access_to_external_client_apps.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b4a6ca1e82905f9ccdd2ecdf02a98c1918936987c9b6e371fd124231cd7ff21c
description: These security settings restrict application access and App Launcher visibility to a specific subset of users by requiring explicit administrative pre-authorization through assigned profiles and permission sets.
products:
  - Security
release: "264"
---
# Configure OAuth Policies: Specify Profiles/Perm Sets for Access to External Client Apps Control

These security settings restrict application access and App Launcher visibility to a specific subset of users by requiring explicit administrative pre-authorization through assigned profiles and permission sets.

## Control Name

External Client Apps: Configure OAuth Policies: Admin approved users are pre-authorized for External Client Apps & Specify Profiles/Perm sets for access to External Client Apps

## Recommended Configuration

Preauthorize User App Access Through External Client App Policies - select Admin approved users are pre-authorized.

Configure an External Client App to Show in the App Launcher - select Admin-approved users are pre-authorized and specify the authorized profiles and permission sets.

## Control Overview

These security settings restrict application access and App Launcher visibility to a specific subset of users by requiring explicit administrative pre-authorization through assigned profiles and permission sets.

## Security Risk If Not Configured

The absence of admin-approved pre-authorization and defined permission sets lead to reduced oversight and unauthorized identification of sensitive organizational tools, which increases the potential blast radius of a compromised application.

## Threat Scenarios

An unauthorized user or a compromised account identifies and targets a sensitive financial tool in the App Launcher that was globally visible, later harvesting data because the platform lacked administrative pre-approval constraints.

## Estimated CVSS Score Range

High (7.0–8.9).

## Risk Impact Considerations

Failure to constrain application access facilitates the proliferation of unmanaged data access points and allows malicious actors to perform internal reconnaissance to map out the organizational software ecosystem for potential exploitation.

## Higher Risk When

When the application provides access to regulated data and is made visible to the entire workforce regardless of their functional role or verified need-to-know status.

## Low Risk When

If the company enforces a restrictive visibility model where tools are only provisioned to users after a formal security review and the assignment of a specific permission set.

## Business and Integration Considerations

Implementing these controls makes sure that only vetted applications are accessible, though it requires an established administrative process to manage the lifecycle of profile and permission set assignments for the user base.

## Recommended Remediation

Go to the OAuth Policies for the External Client App, select Admin approved users are pre-authorized, and then explicitly add the authorized profiles and permission sets to the policy.

## Security Health Review Guidance

Security Health Review identifies administrative pre-authorization as a strongly recommended standard to maintain centralized control over the application ecosystem and prevent the unauthorized discovery of sensitive business tools.

#### See Also

- [Pre-Authorize User App Access Through External Client App Policies](https://help.salesforce.com/s/articleView?id=xcloud.branded_apps_allow_deny_con_app.htm&type=5&language=en_US)