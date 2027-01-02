---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 6fc0813b58b0f28b8ad402572a0d6526da7304f5de2f0da39d1201019c3c04ad
title: Write Bot Message
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/rpa-builder/latest/toolbox-system-write-bot-message.md
canonical_url: https://docs.mulesoft.com/rpa-builder/latest/toolbox-system-write-bot-message
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 48500b6ae3a9311922ee4066edea4046ad7635fc8cb4451edff8ce9ad94edb15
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

# Write Bot Message

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

The Write Bot Message action step enables you to enrich the result message the RPA Bot generates
after each failed run. In case of execution failure, this message shows in the **Run Results**
section of the **Process Management** view in RPA Manager.

Bot messages shouldn’t exceed 2000 characters. Mapping an activity parameter containing more than
2000 characters causes the message to show truncated in RPA Manager bot message logs. To view the
complete bot log, download the log files in RPA Manager.

## Properties

- **Bot message**

  The text to write in the message.

- **Overwrite message**

  Select this option to overwrite the previous messages shown in **Run Results**.

## Inbound Variables

- **Bot message**

  The text to write in the message.

## Outbound Variables

This action step has no outbound Variables.

## See Also

- [RPA Manager: View the Bot Log Messages](https://docs.mulesoft.com/rpa-manager/botmanagement-troubleshoot#view-the-bot-log-messages)

- [RPA Manager: Download the Log Files of a Bot](https://docs.mulesoft.com/rpa-manager/botmanagement-troubleshoot#download-the-log-files-of-a-bot)
