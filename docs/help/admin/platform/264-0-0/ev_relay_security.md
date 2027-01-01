---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c1a658ad9ed99f7148cc72e9a580d747d7c90d4ba08c1dd8787ba9afa7578729
title: Event Relay Security
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/ev_relay_security.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.ev_relay_security.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6b21420177734c8b5965f4cfad029a7854e5ba204334009c5c4815aac16958e9
description: Event relays send events to Amazon EventBridge securely using HTTP/1.1 with TLS. Event data is encrypted while in transit over the web. Salesforce is a registered partner of Amazon EventBridge and uses EventBridge Partner APIs to send events to Amazon EventBridge.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Event Relay Security

Event relays send events to Amazon EventBridge securely using HTTP/1.1 with TLS. Event data is encrypted while in transit over the web. Salesforce is a registered partner of Amazon EventBridge and uses EventBridge Partner APIs to send events to Amazon EventBridge.

As a registered partner of EventBridge, Salesforce creates partner event sources and streams events to EventBridge without the need for AWS account authentication. Event relays use only the AWS account ID and region, which are stored in named credentials.

#### See Also

- [_Amazon EventBridge Partner Onboarding Guide_](https://docs.aws.amazon.com/eventbridge/latest/onboarding/amazon_eventbridge_partner_onboarding_guide.html)
- [Create a Named Credential for Event Relay Setup](https://help.salesforce.com/s/articleView?id=platform.ev_relay_create_named_credential.htm&release=264.0.0&type=5 "A named credential stores your AWS account information. You use the named credential later to set up an event relay. You can create a named credential in the Salesforce user interface in Setup.")