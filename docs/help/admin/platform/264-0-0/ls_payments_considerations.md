---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 593023e8d384fcfba16831912a4d52785ce0a2cdf71fdeee6c61a516b7d3036f
title: Considerations for Using Payments
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/ls_payments_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.ls_payments_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ac34dce00c5bcf37d25601691fc6f7f7da32f276dab51e6e7a90cc9026e7c0a3
description: Before you use payments, keep these considerations in mind.
products:
  - Scheduler
  - Salesforce Platform
release: "264"
---
# Considerations for Using Payments

Before you use payments, keep these considerations in mind.

- Salesforce Scheduler supports only US dollars as the payment currency.
- Payment notification emails rely on platform events. If the platform event allocation in your Salesforce org is exhausted, payment emails aren’t sent to customers. If required, purchase an add-on for more platform events.
- The appointment confirmation email template doesn’t have a link to modify or cancel the appointment. To add a link for your customers, find and add the URL from your Experience Cloud site to the template.
- Add the Authenticated Payer permission set to the profiles of your authenticated community users.
- To see the payment details of a service appointment, users must have read access to the service appointment record through sharing. Guest users don’t need record access. Instead, when [Turn On Email Verification for Guest Users](https://help.salesforce.com/s/articleView?id=platform.ls_turn_on_guest_email_verification.htm&release=264.0.0&type=5 "Require guest users to verify their email address with a one-time password (OTP) before Salesforce Scheduler saves or cancels their service appointments.") is turned on, guest users must verify their email address with a one-time password (OTP) before they can see payment details. Make sure that guest flows that show payment details include the OTP Validation Flow subflow.

#### See Also

- [Standard-Volume Platform Event Allocations](https://developer.salesforce.com/docs/atlas.en-us.platform_events.meta/platform_events/platform_event_limits.htm#platform_events_limits_svpe)
- [Increase Your Event Delivery and Publishing Allocations with a Platform Event Add-On License](https://developer.salesforce.com/docs/atlas.en-us.platform_events.meta/platform_events/platform_event_limits.htm#platform_events_limits_entitlement)