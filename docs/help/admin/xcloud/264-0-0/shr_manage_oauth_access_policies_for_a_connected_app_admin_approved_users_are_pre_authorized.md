---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 64579b87333ebd7780824ef7e4bbb9c45aedd1eae6ba84651c57da4c1b47db67
title: "Manage OAuth Access Policies for a Connected App: Admin-Approved Users Are Pre-Authorized Control"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/shr_manage_oauth_access_policies_for_a_connected_app_admin_approved_users_are_pre_authorized.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.shr_manage_oauth_access_policies_for_a_connected_app_admin_approved_users_are_pre_authorized.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bc5ec1661cad7506802e09c57b18f74eea3460148a4d4ef2dee9594ebf502c1c
description: This setting changes the app's access policy from "All users may self-authorize" to a restricted model where only users with a specific Profile or Permission Set assigned to the app can log in.
products:
  - Security
release: "264"
---
# Manage OAuth Access Policies for a Connected App: Admin-Approved Users Are Pre-Authorized Control

This setting changes the app's access policy from "All users may self-authorize" to a restricted model where only users with a specific Profile or Permission Set assigned to the app can log in.

## Control Name

Connected Apps: Manage OAuth Access Policies for a Connected App: Admin approved users are pre-authorized

## Recommended Configuration

Permitted Users - Select "Admin approved users are pre-authorized".

## Control Overview

This setting changes the app's access policy from "All users may self-authorize" to a restricted model where only users with a specific Profile or Permission Set assigned to the app can log in.

## Security Risk If Not Configured

When not configured, any user in your Salesforce org can grant an external application access to their data and your CRM environment without any administrative oversight or vetting of the app's security.

## Threat Scenarios

An employee inadvertently authorizes an app or a malicious phishing site that requests broad OAuth scopes, allowing the external tool to silently harvest company data under that user's identity.

## Estimated CVSS Score Range

Critical (9.0–10.0).

## Risk Impact Considerations

Allowing self-authorization leads to "app sprawl" and data fragmentation, making it impossible for security teams to track which external vendors have active "backdoor" access to the Org's data.

## Higher Risk When

Users have broad object permissions or "Export Reports" capabilities, as they can inadvertently authorize an app to exfiltrate massive volumes of PII or proprietary data.

## Low Risk When

The company has disabled the "User Ability to Install Connected Apps" system permission and strictly enforces a "Private" sharing model that limits what any single user can see.

## Business and Integration Considerations

Implementing this requires an administrative workflow to assign the app to the correct Profiles or Permission Sets, which makes sure that only the intended business units can use the integration.

## Recommended Remediation

Edit the Connected App OAuth Policies. Change the Permitted Users dropdown to "Admin approved users are pre-authorized," and then explicitly add the authorized Profiles or Permission Sets to the app's related list.

## Security Health Review Guidance

Security Health Review identifies "Admin Pre-authorization" as a mandatory gatekeeping control for Connected App Access.

#### See Also

- [Manage OAuth Access Policies for a Connected App](https://help.salesforce.com/s/articleView?id=xcloud.connected_app_manage_oauth.htm&type=5&language=en_US)