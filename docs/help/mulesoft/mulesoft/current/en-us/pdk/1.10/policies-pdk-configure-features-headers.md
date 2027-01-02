---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: c556e2586b379dcde00a2026063f9f67d7b3fc420bd4b8904982da8bd73e54fe
title: Reading and Writing Request Headers and Bodies
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/pdk/1.10/policies-pdk-configure-features-headers.md
canonical_url: https://docs.mulesoft.com/pdk/1.10/policies-pdk-configure-features-headers
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 497ed3fb5c3fec0b21e21715984a2e4cf1d2764e76c42deb4696e1fdcb2bbf2a
description: MuleSoft Documentation Site
products:
  - Omni Gateway Policy Development Kit (PDK)
release: "1.10"
latest: false
---
---
product: Omni Gateway Policy Development Kit (PDK)
version: 1.10
---

# Reading and Writing Request Headers and Bodies

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Omni Gateway Policy Development Kit (PDK), provides two seperate ways to read and write headers and
bodies. Choose either depending on your use case:

- [Reading and Writing Request Headers and Bodies with Separate Event States](https://docs.mulesoft.com/pdk/1.10/policies-pdk-configure-features-headers-event):
  Use the event flow method when you:

  - Don’t need to read the request body and don’t want to buffer the entire payload.

  - Need to stream the request payload.

- [Reading and Writing Request Headers and Bodies with Stop Iteration](https://docs.mulesoft.com/pdk/1.10/policies-pdk-configure-features-headers-stop):
  Use the stop iteration method when:

  - Your policy must read and write headers and bodies at the same time.
