---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 0c8c2dbb353c910fd9a2bf7734f826f4a0344c5944500039b20ab112791fa265
title: Write Bot Message
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/rpa-builder/6.6/toolbox-system-write-bot-message.md
canonical_url: https://docs.mulesoft.com/rpa-builder/6.6/toolbox-system-write-bot-message
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 99c14ad1c9600b1d1827b3f34fbb8a478421f9dcac7308780816a7cb93e7dab1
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

# Write Bot Message

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

The Write Bot Message Action Step enables you to enrich the result message the RPA Bot generates
after each failed run. In case of execution failure, this message shows in the **Run Results**
section of the **Process Management** view in RPA Manager.

## Properties

- **Bot message**

  The text to write in the message.

- **Overwrite message**

  Select this option to overwrite the previous messages shown in **Run Results**.

## Inbound Variables

- **Bot message**

  The text to write in the message.

## Outbound Variables

This Action Step has no outbound Variables.

## See Also

[RPA Manager: View Run Results](https://docs.mulesoft.com/rpa-manager/processautomation-deploy#view-run-results)
