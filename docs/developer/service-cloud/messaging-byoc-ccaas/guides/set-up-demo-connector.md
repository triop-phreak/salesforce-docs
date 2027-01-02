---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 62cea8840b48ea4eab463191620b576983fb70bb47c2dea0d116579ad360d33e
title: Set Up the Demo Connector
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/messaging-byoc-ccaas/guides/set-up-demo-connector.md
canonical_url: https://developer.salesforce.com/docs/service/messaging-byoc-ccaas/guide/set-up-demo-connector.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8578fd93767b0a6631d10154f382fcb5a3f4ee1b6cd1d4da1200c468d19a5865
products:
  - Digital Engagement
---
# Set Up the Demo Connector

To verify the managed package was successfully created and is ready for distribution, set up the interactive Salesforce CCaaS Voice/Messaging Demo simulator to test the messaging and voice components in the partner contact center:

- Send inbound messages from the customer to the rep. The demo connector constructs the Interaction Service request payloads and sends the request to the Interaction Service.
- Subscribe to the custom platform event the demo connector uses to receive outbound messages from the rep in Salesforce and forward those messages to the customer. For outbound integrations, see the [Pub/Sub API Developer Guide](https://developer.salesforce.com/docs/platform/pub-sub-api/guide/intro.html) for information about subscribing to custom platform events. See our [Outbound Event Reference](https://developer.salesforce.com/docs/service/messaging-byoc-ccaas/references/byoc-ccaas-outbound-event-reference/outbound-event-reference.html) for information about important events to consume.
- Perform various voice call tasks. Refer to the [Test Your Implementation with the Voice Call Simulator](https://developer.salesforce.com/docs/atlas.en-us.voice_pt_developer_guide.meta/voice_pt_developer_guide/voice_pt_test_implementation.htm) documentation to read about the different ways to test the voice components.

Use the sample implementation in GitHub to set up the CCaaS demo connector: [https://github.com/salesforce-misc/byo-demo-connector](https://github.com/salesforce-misc/byo-demo-connector).

**tip:** The demo connector is intended as a reference example only. You must create your own connector for your integration before packaging it.
