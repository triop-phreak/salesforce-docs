---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 422c767a157275fcd28ada8879cf2b0af8384c8cb708dafc10deb500d217e747
title: Migrating Message Properties
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/mule-runtime/4.4/migration-message-properties.md
canonical_url: https://docs.mulesoft.com/mule-runtime/4.4/migration-message-properties
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 84c8827b7728a12bea350e5135d5b06fd16da5461356af60b2635bf21aabc461
description: MuleSoft Documentation Site
products:
  - Mule Runtime
release: "4.4"
latest: false
---
---
product: Mule Runtime
version: 4.4
---

# Migrating Message Properties

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

In Mule 3, there are several property scopes that you can use for different purposes. In Mule 4,
most of these scopes have been removed.

## Invocation Properties

Invocation properties are now called `variables` in Mule 4. Their behavior is exactly the same as in
Mule 3.

## Inbound Properties, Outbound Properties, Inbound and Outbound Attachments

These scopes do not exist in Mule 4. See [Intro Mule Message](https://docs.mulesoft.com/mule-runtime/4.4/intro-mule-message) for more
information about migration.

## See Also

[Introduction to Mule 4: The Mule Message](https://docs.mulesoft.com/mule-runtime/4.4/intro-mule-message)

[Mule Events](https://docs.mulesoft.com/mule-runtime/4.4/about-mule-event)

[Mule Message Structure](https://docs.mulesoft.com/mule-runtime/4.4/about-mule-message)

[Variables in Mule Events](https://docs.mulesoft.com/mule-runtime/4.4/about-mule-variables)
