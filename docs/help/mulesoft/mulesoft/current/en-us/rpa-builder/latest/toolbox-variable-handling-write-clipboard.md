---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 58cfde87352d9d678bc31e904138e30ab61ca91292f86897f9cff904e29e530d
title: Write Clipboard
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/rpa-builder/latest/toolbox-variable-handling-write-clipboard.md
canonical_url: https://docs.mulesoft.com/rpa-builder/latest/toolbox-variable-handling-write-clipboard
source_site: docs.mulesoft.com
content_type: documentation
content_hash: baf4412a4dd26f7dd0fa14310fe0fba5f4eaf3355188954e756a4d70c59389c1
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

# Write Clipboard

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Use _Write Clipboard_ to copy a piece of text to the clipboard. This will replace the content s of
the clipboard with the text. This is similar to the copy function, `<Ctrl>`+`<C>`, used in a text
editor to copy a selected piece of text, but in this case a value from the _Workflow_ is used for
the clipboard instead of selected text. You can either enter the text used by _Write Clipboard_
yourself, or use the value of a variable.

## Properties

_Write Clipboard_ has no special properties.

Other Properties that are the same in all action steps are described in the section on **Common
Properties**.

## Inbound Variables

**Clipboard Text** Enter the text that should be copied to the clipboard when this action step is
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
