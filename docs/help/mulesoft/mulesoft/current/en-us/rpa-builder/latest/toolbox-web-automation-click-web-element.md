---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 9cc0019054c4b7ceb63b2a1602c4275e1133616980d5ff4de48974b24f6812b0
title: Click Web Element
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/rpa-builder/latest/toolbox-web-automation-click-web-element.md
canonical_url: https://docs.mulesoft.com/rpa-builder/latest/toolbox-web-automation-click-web-element
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 9a0622af7f5742110b4ef0ab4e68485fd4aa60bf0ecd01e7bf4525d36f6a1e92
description: MuleSoft Documentation Site
products:
  - RPA Builder
release: "6.7"
latest: true
---
---
product: RPA Builder
version: 6.7
is-latest-version: true
---

# Click Web Element

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Simulate mouse input on a website element.

The available click types are:

- **Single Left Click**

- **Single Left Click (Wait for page load)**

  Waits for the page to finish loading and then simulates the click. If the page does not load, the
  action step fails.

- **Double Left Click**

- **Single Right Click**

- **No Click (Hover)**

  Simulates a mouse hover.

## Properties

- **Click Type**
