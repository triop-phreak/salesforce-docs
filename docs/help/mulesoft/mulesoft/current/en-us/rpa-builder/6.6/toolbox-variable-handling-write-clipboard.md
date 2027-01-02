---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 4a881c8f6c113717f89a6bada046986e3698f9794cedec5f28d3b329db85bc4e
title: Write Clipboard
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/rpa-builder/6.6/toolbox-variable-handling-write-clipboard.md
canonical_url: https://docs.mulesoft.com/rpa-builder/6.6/toolbox-variable-handling-write-clipboard
source_site: docs.mulesoft.com
content_type: documentation
content_hash: a1b4456358ced6d28aa660accfc6b88bf2ad5b6c8c275854d026d6cd3eb1798e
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

# Write Clipboard

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Use _Write Clipboard_ to copy a piece of text to the clipboard. This will replace the content s of
the clipboard with the text. This is similar to the copy function, `<Ctrl>`+`<C>`, used in a text
editor to copy a selected piece of text, but in this case a value from the _Workflow_ is used for
the clipboard instead of selected text. You can either enter the text used by _Write Clipboard_
yourself, or use the value of a variable.

## Properties

_Write Clipboard_ has no special properties.

Other Properties that are the same in all Action Steps are described in the section on **Common
Properties**.

## Inbound Variables

**Clipboard Text** Enter the text that should be copied to the clipboard when this _Action Step_ is
executed. You can also transfer the content of a _Workflow_ variable to the clipboard. To do so,
click on the pin and select one of the available variables.

## Outbound Variables

**Write Clipboard** The _Write Clipboard.ClipboardText_ variable provides the text to be written to
the clipboard.

## Example

_Write Clipboard_ can be useful in transactions and robotic applications when it is necessary to
enter text quickly. This might be necessary, for example, when an article description or a password
has to be entered automatically into a field. Another use for this function might be to transfer
data (text) from application 'A' to GUI 'B'.
