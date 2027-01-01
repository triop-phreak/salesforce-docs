---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1d86e201f7ab0522006ecca3331815162a6fc78ea6b3b79e388366184a27b6ae
title: "Configure TLS Settings for Outbound Emails: Set TLS Setting to Required Control"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/shr_configure_tls_settings_for_outbound_emails_set_tls_setting_to_required.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.shr_configure_tls_settings_for_outbound_emails_set_tls_setting_to_required.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f6ab4679506906f39dde2f16b0acc9d0b79ee041c410a7cc50e70e3336d8b9e8
description: Enforces transport‑layer encryption for all outbound emails sent through Salesforce’s email infrastructure.
products:
  - Security
release: "264"
---
# Configure TLS Settings for Outbound Emails: Set TLS Setting to Required Control

Enforces transport‑layer encryption for all outbound emails sent through Salesforce’s email infrastructure.

## Control Name

Email Security - Deliverability (Configure TLS settings for outbound emails; Set TLS Setting to "Required").

## Control Overview

Enforces transport‑layer encryption for all outbound emails sent through Salesforce’s email infrastructure, so that messages are protected in transit and can’t be read or intercepted by unauthorized parties on the network.

## Description

This setting requires that outbound email traffic use TLS (Transport Layer Security) when communicating with recipient mail servers. If the receiving server does not support TLS, Salesforce will not deliver the message, preventing unencrypted transmission of sensitive content.

## Recommended Configuration

On the Deliverability Setup page, in the Transport Layer Security (TLS) (Emails from Salesforce or Email Relay Only) section, set **TLS Setting** to **Required**.

## Security Impact

Protects the confidentiality of email content in transit, reducing the risk of eavesdropping, man‑in‑the‑middle attacks, and accidental exposure of sensitive information on shared or public networks.

## Business Impact

Aligns outbound email with general data‑protection and privacy expectations, supports compliance with internal and external security policies, and reassures customers and partners that Salesforce‑originated communications are encrypted.

## Security Risk If Not Configured

Unencrypted outbound email via missing TLS enforcement allows attackers to intercept or read email contents as they travel between Salesforce and recipient mail servers.

## Threat Scenarios

Network‑level attackers or malicious insiders on the same path as email traffic can capture unencrypted messages containing sensitive data such as passwords, PII, or financial information; this can also violate data‑protection regulations or contractual obligations.

## Estimated CVSS Score Range

High (7.0–8.9).

## Risk Impact Considerations

The impact is highest when Salesforce sends emails containing PII, financial data, or other regulated information to external recipients. The impact is lower when most email traffic is low‑sensitivity or internal‑only.

## Higher Risk When

Salesforce sends outbound emails with sensitive or regulated data to external domains, or when the company operates in a regulated industry (for example, finance, healthcare, government).

## Low Risk When

Outbound email volume is low, messages contain only non‑sensitive internal information, or external recipients’ mail servers are known to consistently support TLS‑enabled connections.

## Business and Integration Considerations

Verify that your key recipient domains accept TLS‑encrypted email and coordinate with external email‑admin teams if hard failures occur, as "Required" may block delivery to legacy or non‑TLS‑supporting servers.

## Security Health Review Guidance

Strongly recommended.

## Who Is Impacted

System administrators, marketing and communication teams, any business users who send email from Salesforce, and external recipients who receive Salesforce‑originated messages.

#### See Also

- [Set Up Transaction Layer Security (TLS)](https://help.salesforce.com/s/articleView?id=xcloud.emailadmin_set_up_tls.htm&release=264.0.0&type=5 "Transaction Layer Security (TLS) encrypts the contents of an email transaction during transmission. The sender and receiver can also use it to verify each other's identity. You can choose a TLS setting when sending email through Salesforce or through an email relay.")