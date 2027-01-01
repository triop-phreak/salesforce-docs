---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6cb50e45b3e00d3212bbd246325137d1d5683cc9978214f9ae615859089f0fe7
title: Enforce Email Privacy Settings Control
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/shr_enforce_email_privacy_settings.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.shr_enforce_email_privacy_settings.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 06d7e8582f41d31eb6aca5ca946919156aed75a7052367de07ee1001b09e72b8
description: Organization‑level setting that enforces strict email‑privacy behavior for Salesforce‑sent messages, limiting exposure of internal addressing and metadata that could aid phishing or social‑engineering attacks.
products:
  - Security
release: "264"
---
# Enforce Email Privacy Settings Control

Organization‑level setting that enforces strict email‑privacy behavior for Salesforce‑sent messages, limiting exposure of internal addressing and metadata that could aid phishing or social‑engineering attacks.

## Control Name

Email Security - Deliverability (Select 'Enforce Email Privacy Settings')

## Control Overview

Organization‑level setting that enforces strict email‑privacy behavior for Salesforce‑sent messages, limiting exposure of internal addressing and metadata that could aid phishing or social‑engineering attacks.

## Description

When enabled, Salesforce restricts certain email‑privacy behaviors such as hiding BCC recipients, limiting directory‑based recipient lookups, and reducing the visibility of internal user details in email metadata, so that external recipients cannot easily infer internal org structure or user relationships.

## Recommended Configuration

On the Deliverability Setup page, in the Data Protection and Privacy section, select **Enforce email privacy settings**.

## Security Impact

Reduces the amount of internal company information exposed through email headers and recipient handling, making it harder for attackers to craft targeted spear‑phishing campaigns or to map internal user relationships.

## Business Impact

Supports compliance and internal‑communication‑privacy expectations without significantly changing the core user‑facing email workflow; mainly affects how internal recipients are represented in message metadata.

## Security Risk If Not Configured

Disabled email privacy and protection settings for users allow more internal metadata and addressing details to leak to external recipients, increasing the data available to attackers.

## Threat Scenarios

Significant risk of reduced protection against spoofing and allowing malicious emails to reach inboxes disguised as legitimate communications; for example, an attacker can use exposed internal‑group‑membership or BCC information to craft highly targeted phishing emails that appear to come from trusted internal senders.

## Estimated CVSS Score Range

Critical (9.0–10.0).

## Risk Impact Considerations

The impact is highest when Salesforce is used to send email to external parties from shared mailboxes or distribution‑style users, and when those users have broad internal‑group or BCC visibility.

## Higher Risk When

You send outbound emails to customers, partners, or prospects from roles with broad internal visibility (for example, shared‑support or sales‑ops users), and the company is subject to strict data‑privacy or email‑handling requirements.

## Low Risk When

Most email traffic is internal, or external email is routed through a separate, tightly controlled email gateway that already enforces similar privacy controls.

## Business and Integration Considerations

A must have for any org that sends email to external parties. Test with a small user group first to confirm that necessary workflows (for example, internal notification patterns) are not disrupted.

## Security Health Review Guidance

Must have.

## Who Is Impacted

Users who send outbound email from Salesforce, system administrators, email‑security and compliance teams, and external recipients who receive Salesforce‑originated messages.

#### See Also

- [Enable the Enforce Email Privacy Settings Preference](https://help.salesforce.com/s/articleView?id=sales.emailadmin_enforce_email_privacy_settings.htm&type=5&language=en_US)