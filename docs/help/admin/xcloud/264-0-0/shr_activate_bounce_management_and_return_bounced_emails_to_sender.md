---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6b53e9ec9710d25527d94f849dbead07a57830e6df5ca1c6ba704c702d9d190b
title: Activate Bounce Management and Return Bounced Emails to Sender Control
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/shr_activate_bounce_management_and_return_bounced_emails_to_sender.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.shr_activate_bounce_management_and_return_bounced_emails_to_sender.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dd5be9927ea56a1c4aa0ff200f1be084230753847cc6b3640375f5798f6a13bb
description: Enables Salesforce to track and handle failed email deliveries (bounces) for outbound org email, including notifying senders when messages cannot be delivered successfully.
products:
  - Security
release: "264"
---
# Activate Bounce Management and Return Bounced Emails to Sender Control

Enables Salesforce to track and handle failed email deliveries (bounces) for outbound org email, including notifying senders when messages cannot be delivered successfully.

## Control Name

Email Security - Deliverability (Select "Activate bounce management" and "Return bounced emails to sender").

## Control Overview

Enables Salesforce to track and handle failed email deliveries (bounces) for outbound org email, including notifying senders when messages cannot be delivered successfully.

## Description

When bounce management is activated, Salesforce captures and logs email‑delivery failures, such as invalid addresses, mailbox‑full errors, or spam filter rejections, and can route bounce notifications back to the original sender for follow‑up or cleanup.

## Recommended Configuration

On the Deliverability Setup page, in the Bounce Management (Emails from Salesforce or Email Relay Only) section, select **Activate bounce management** and **Return bounced emails to sender**.

## Security Impact

Improves visibility into failed email‑delivery attempts and helps prevent stale or invalid addresses from being used in ongoing campaigns, which can otherwise degrade sender reputation and expose the company to abuse or misdirected information.

## Business Impact

Supports cleaner contact lists, better campaign performance, and improved email‑sender health metrics. It also helps users understand when messages fail to reach recipients, enabling corrective action.

## Security Risk If Not Configured

Lack of Bounce Management for Outbound Organizational Email deliverability allows undetected delivery failures to accumulate, which can distort metrics and increase the risk of misdirected or misaddressed sensitive communications.

## Threat Scenarios

Stale or invalid email addresses in Salesforce may be used unknowingly to send sensitive or high‑value messages, which might then be captured by attackers or inadvertently leaked to unintended recipients if the address is reused or repurposed.

## Estimated CVSS Score Range

Medium (4.0–6.9).

## Risk Impact Considerations

The impact is lower than encryption or domain‑verification controls, but becomes more important for large‑volume email programs or when email‑contact data quality is critical (for example, in financial services or healthcare).

## Higher Risk When

Large‑scale marketing or notification programs, frequently changing or low‑quality contact data, or environments where sender‑reputation and compliance with email‑privacy rules are tightly monitored.

## Low Risk When

Low‑volume outbound email, mostly internal communications, or where another email‑gateway or ESP already handles bounce‑management and reporting.

## Business and Integration Considerations

Implement after core security settings (TLS, DKIM, privacy, standard security mechanisms) are in place; make sure that users who manage outbound email understand how to act on bounce reports.

## Security Health Review Guidance

Good to have.

## Who Is Impacted

System administrators, email‑marketing teams, sales and service users who send outbound email, and compliance teams that monitor email‑delivery practices.

#### See Also

- [Enable Email Bounce Handling](https://help.salesforce.com/s/articleView?id=sales.emailadmin_bounce_enable.htm&type=5&language=en_US)