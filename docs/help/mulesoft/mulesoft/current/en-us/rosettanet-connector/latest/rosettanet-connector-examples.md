---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: be6c4f9849fb6cb92341fcdf652bd2443372ea4baf7e87c128c59f622a184a69
title: RosettaNet Connector Examples
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/rosettanet-connector/latest/rosettanet-connector-examples.md
canonical_url: https://docs.mulesoft.com/rosettanet-connector/latest/rosettanet-connector-examples
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 5ec435fe852574de5c83842ad0fa09f0f10dde309aeca35160c172029bb9d89d
description: MuleSoft Documentation Site
products:
  - RosettaNet Connector
release: "3.2"
latest: true
---
---
product: RosettaNet Connector
version: 3.2
is-latest-version: true
---

# RosettaNet Connector Examples

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Mule applications using Anypoint Connector for RosettaNet (RosettaNet Connector) must include one
global configuration for the external libraries required by the active security mode. Each example
includes instructions for configuring **RosettaNet External Libs - Non FIPS**. If you use FIPS 140-2
or FIPS 140-3 security mode, configure the external libraries to match the `mule.security.model`
value. See the
[RosettaNet Connector Release Notes](https://docs.mulesoft.com/release-notes/connector/rosettanet-connector-release-notes-mule-4)
for the required library versions for each connector version.

This documentation provides two examples:

[RosettaNet Connector Dedicated Example](https://docs.mulesoft.com/rosettanet-connector/latest/rosettanet-connector-dedicated-example): This example
demonstrates `DEDICATED` listener mode for a single Buyer app and Seller app. The Buyer uses a
dedicated initiator configuration to send Purchase Orders and receive Purchase Order Confirmations.
The Seller uses a dedicated responder configuration to receive Purchase Orders and send Purchase
Order Confirmations.

[RosettaNet Connector Shared Example](https://docs.mulesoft.com/rosettanet-connector/latest/rosettanet-connector-shared-example): This example
demonstrates `SHARED` listener mode for three Buyers in one app and one Seller app. Each Buyer uses
dedicated initiator configurations to send Purchase Orders and receive Purchase Order Confirmations.
The Seller uses one shared responder configuration to receive Purchase Orders and dedicated
responder configurations to send Purchase Order Confirmations.
