---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: c65e567f6839056fe2dc182109c71008ab104e0aa3c90ff24f11e2859bd4763b
title: Confirm Alert Box
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/rpa-builder/6.6/toolbox-web-automation-confirm-alert-box.md
canonical_url: https://docs.mulesoft.com/rpa-builder/6.6/toolbox-web-automation-confirm-alert-box
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 3b8753b4b6b44feb1f1c31cf8153991a0c2244a1d007c8d817363d1a0a1eaefa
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

# Confirm Alert Box

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

This _Web Automation_ object allows you to confirm or dismiss _JavaScript_ Alert Boxes, and enter
text in _JavaScript_ input boxes.

## Properties

**Action on Messagebox** Decide whether to accept a message box (equivalent to clicking _OK_) or
dismiss it (equivalent to clicking _Cancel_). If you are handling an input box (a message box with a
text input field) and want to enter text, set this to _Enter Text_.

**Text to send** Text that should be entered. Only applicable for message boxes with a text input
field when _Action on Messagebox_ is set to _Enter Text_.

## Inbound Variables

**Action on Messagebox** Decide whether to accept a message box (equivalent to clicking _OK_) or
dismiss it (equivalent to clicking _Cancel_). If you are handling an input box (a message box with a
text input field) and want to enter text, set this to _Enter Text_.

## Outbound Variables

The Action Step _Confirm Alert Box_ possesses no outbound variables.

## Wizard

_JavaScript_ pop-ups are a bit difficult to identify. They look slightly different in each browser,
but they always look a bit like system dialogs.
