---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: c75a8a4e93e042971df6a39297cf0008f76a39278c89a0c01c8c61fb11d0d1f8
title: Breakpoints View Reference
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/studio/breakpoint-view-reference.md
canonical_url: https://docs.mulesoft.com/studio/breakpoint-view-reference
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 86550463688199e0c6fc969d7b54cafd4fae72bd5d1aa9186fb333dd3b5a8030
description: MuleSoft Documentation Site
products:
  - Studio
latest: true
---
---
product: Studio
---

# Breakpoints View Reference

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

The **Mule Breakpoints** view displays all breakpoints defined in all the Mule projects opened in
Studio.

![Breakpoint elements highlighted in the Mule Breakpoints View](/mulesoft/current/en-us/studio/_images/breakpoints-view.png)

<table><tbody><tr><td><i data-value="1"></i><b>1</b></td><td><strong>Mute breakpoints</strong><br>Temporarily disables all breakpoints</td></tr><tr><td><i data-value="2"></i><b>2</b></td><td><strong>Disable error breakpoint</strong><br>Enables error breakpoints<br>Any event processor in the application becomes a breakpoint if it throws an error.</td></tr><tr><td><i data-value="3"></i><b>3</b></td><td><strong>Remove all breakpoints</strong><br>When selected, removes all breakpoints but doesn’t remove the event processors under the breakpoint</td></tr><tr><td><i data-value="4"></i><b>4</b></td><td><strong>Remove breakpoint</strong><br>Removes the selected breakpoint</td></tr><tr><td><i data-value="5"></i><b>5</b></td><td><strong>Conditional</strong><br>Sets the condition to evaluate for the selected breakpoint<br>The condition must be a <code>boolean</code>.</td></tr></tbody></table>

## See Also

- [Breakpoints](https://docs.mulesoft.com/studio/breakpoints-concepts)
