---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 0c87eb3be1e785681644878f64d52f19a3e4fdedc31dcb451dbc0ee12f306b1d
title: Click Web Element
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/rpa-builder/6.6/toolbox-web-automation-click-web-element.md
canonical_url: https://docs.mulesoft.com/rpa-builder/6.6/toolbox-web-automation-click-web-element
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 649cc6acc63c7c6282a81da0c88f2c99f068bb5479cca656a1472d3b8b483a1a
description: MuleSoft Documentation Site
products:
  - RPA Builder
release: "6.6"
latest: false
---
---
product: RPA Builder
version: 6.6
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
