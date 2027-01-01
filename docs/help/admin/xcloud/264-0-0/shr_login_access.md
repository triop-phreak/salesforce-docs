---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7dec61cc44d6b80e2d4342d18cc33d0bdf34ef19fb2e5693bcc38bc1336ec47d
title: Login Access Control
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/shr_login_access.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.shr_login_access.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f92d459f57c4fb79bb5779706fe6e872fd760b9337241a348d54ad9c8401efcf
description: Salesforce allows Salesforce admin to set up your org to allow Salesforce support users, partner support users, or subscribers to log in to a Salesforce org as another user.
products:
  - Security
release: "264"
---
# Login Access Control

Salesforce allows Salesforce admin to set up your org to allow Salesforce support users, partner support users, or subscribers to log in to a Salesforce org as another user.

## Control Name

Login Access Policies

## Recommended Configuration

Enable the Multi-Factor Authentication for login as.

Require admin login as to notify customer: On the Login Access Policies Setup page, deselect **Administrators Can Log in as Any User**.

Prevent users from granting access to a publisher: On the Login Access Policies Setup page,select **Available to Administrators Only**.

## Control Overview

Salesforce allows Salesforce admin to set up your org to allow Salesforce support users, partner support users, or subscribers to log in to a Salesforce org as another user. Strict control of this Login Access capability helps to control unauthorized action performed using Login Access sessions.

## Security Risk If Not Configured

Improper Salesforce Login Access setup leads to the risk of permission bypass or Insider Threat window, where sensitive data can be accessed without explicit user consent or a valid business justification by the support or partner support users.

## Threat Scenarios

A threat actor who has compromised an admin account—silently impersonates a high-level executive to access sensitive financial data or confidential HR records without the executive's knowledge. Because the impersonation session inherits the target user’s full permissions and may not require a re-challenge for MFA, the attacker can exfiltrate proprietary information.

## Estimated CVSS Score Range

High (7.0–8.9).

## Risk Impact Considerations

Risk severity depends on the user population size and access privileges granted upon login.

## Higher Risk When

User identity verification is not in place (MFA or others), no event monitoring in place.

## Low or No Risk When

This control can be considered low risk when one or more of the following are implemented:

- MFA Enforcement or identity verification is in place: MFA is enforced for Salesforce users or when login as is used
- IP Login Restriction at the network layer: IP Login restriction for users with privileges to modify the setup
- Login timeout: Automatically log users out of the service provider when they log out of Salesforce or login as is terminated.

## Business and Integration Considerations

Customers should evaluate their business process regarding user login access.

## Recommended Remediation

To enable user consent for admin login as user and restrict publisher access granting capability by user without admin acknowledgement.

## Security Health Review Guidance

Security Health Review identifies the platform configuration related to Login Access. As part of the baseline security, Security Health Review evaluates login access controls, including notification and consent when a user account is accessed, to make sure that the feature aligns with general privacy and compliance best practices.

#### See Also

- [Login Access](https://help.salesforce.com/s/articleView?id=xcloud.identity_login_access.htm&type=5&language=en_US)
- [Control Login Access Policies](https://help.salesforce.com/s/articleView?id=xcloud.controlling_login_access.htm&type=5&language=en_US)