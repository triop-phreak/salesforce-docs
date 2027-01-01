---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d9e074db604c2bc03094ebd0f75ba3ce169312c31b6080eb0b0646e7136f8d82
title: Restrict User Email Domains Control
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/shr_restrict_user_email_domains.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.shr_restrict_user_email_domains.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5f662e1fd8d76adb604ac70eb6e82a5db708f658201d3fd16c6a5183022575b7
description: Define an allowlist to restrict the email domains allowed in a user’s Email field, to make sure the domains used are trusted.
products:
  - Security
release: "264"
---
# Restrict User Email Domains Control

Define an allowlist to restrict the email domains allowed in a user’s Email field, to make sure the domains used are trusted.

## Control Name

Restrict User Email Domains

## Recommended Configuration

Define an allowlist to restrict the email domains allowed in a user’s Email field. On the Authorized Email Domains Setup page, in the Authorized Email Domains section, click **Add**, and enter a Domain Name.

## Control Overview

Define an allowlist to restrict the email domains allowed in a user’s Email field, to make sure the domains used are trusted. New users with an email address on an authorized email domain can send email from that address through Salesforce without additional verification.

To use this feature, add the authorized email domain and then verify ownership of your domain. Domain verification requires a DNS TXT record for your domain name that equals the verification code.

## Security Risk If Not Configured

Significant risk in offboarding procedures and data governance, as the company loses the ability to monitor or revoke access to the inbox where critical security alerts and corporate information are being sent.

## Threat Scenarios

Malicious user could change their Salesforce email to a personal address to maintain access through password resets or receive sensitive data exports and system notifications outside the company’s oversight.

## Estimated CVSS Score Range

Critical (9.0–10.0).

## Risk Impact Considerations

Risk severity depends on the type of users, user population size, platform email usage.

## Higher Risk When

Unrestricted Send Email permission that is granted to all users.

## Low or No Risk When

This control can be considered low risk when one or more of the following are implemented:

- Limited number of users with Send Email permission: Send email permission provisioning rules are tightly scoped to enforce least privilege.
- IP Login Restriction: IP Login restriction for users with privileges to modify the setup
- MFA Enforcement: MFA is enforced for Salesforce users

## Business and Integration Considerations

Customers should evaluate business justification for each user and profile that has Send Email permission.

## Recommended Remediation

Restrict Send Email permission to authorized profile and restrict domain that can be used.

## Security Health Review Guidance

User email domain restriction is a control that customers configure based on their requirement. This change impacts new users and change to existing users. Existing users without change will not be impacted.

#### See Also

- [Restrict User Email Domain](https://help.salesforce.com/s/articleView?id=platform.users_email_domain_restrict.htm&type=5&language=en_US)