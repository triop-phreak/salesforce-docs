---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 67ed32496368fe874a0d54f54f26c3294238fee463bf2d415b4902a5a29a03a5
title: Proactive Expired Certificate Notification Control
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/shr_proactive_expired_certificate_notification.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.shr_proactive_expired_certificate_notification.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d4caa9d25d87f8e9209244ddf1ea9a15b64d1a8067089a31bc293373e5492c2a
description: Makes sure that active system administrators receive timely alerts before security certificates (SAML, Identity, JWT) expire.
products:
  - Security
release: "264"
---
# Proactive Expired Certificate Notification Control

Makes sure that active system administrators receive timely alerts before security certificates (SAML, Identity, JWT) expire.

## Control Name

Proactive Expired Certificate Notification

## Control Overview

Makes sure that active system administrators receive timely alerts before security certificates (SAML, Identity, JWT) expire.

## Description

Assigns the "Receive Certificate Expiration Notification" system permission via a Permission Set to designated system administrators responsible for infrastructure maintenance.

## Recommended Configuration

Create a dedicated permission set with the "Receive Certificate Expiration Notification" permission enabled and assign it to at least two active system administrators.

## Security Impact

Prevents system disruptions and emergency security bypasses that often occur when certificates expire unexpectedly, forcing teams to scramble for quick fixes.

## Business Impact

Maintenance of service uptime and disruptions for system users. Reduces the need for emergency changes that bypass standard DevOps/Change Management protocols.

## Security Risk If Not Configured

Unnoticed certificate expiration leads to immediate service denial. In high-pressure outages, teams may temporarily resort to weak security practices to restore service, creating a window of vulnerability.

## Threat Scenarios

System Availability: Users cannot log because the SAML signing certificate has expired. Integration Failure: Automated data syncs fail as JWT bearer flows reject expired certificates.

## Estimated CVSS Score Range

High (7.0–8.9).

## Risk Impact Considerations

Higher risk for orgs with complex identity management or those using Salesforce as an IdP for many external downstream applications.

## Higher Risk When

A former employee is set to receive notifications, or when the specific system permission is not assigned to anyone.

## Low Risk When

A process exists to periodically review certificate expirations, or current administrators receive alerts regarding expiring certificates via other mechanisms.

## Business and Integration Considerations

Requires a process to update external systems simultaneously when the Salesforce certificate is rotated to avoid a mismatch.

## Security Health Review Guidance

Security Health Review scans the `User` and `PermissionSet` objects to verify that the `PermissionsReceiveCertificateExpirationNotifications` flag is assigned to active users with Admin-level access.

## Who Is Impacted

Internal employees, administrators, and developers.