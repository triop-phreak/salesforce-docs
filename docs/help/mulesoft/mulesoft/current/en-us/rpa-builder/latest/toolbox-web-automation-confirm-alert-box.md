---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: f4c6351f57f6fecc853b8f875d38ee2d9b10e6ceda60319f154a5d954343de86
title: Confirm Alert Box
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/rpa-builder/latest/toolbox-web-automation-confirm-alert-box.md
canonical_url: https://docs.mulesoft.com/rpa-builder/latest/toolbox-web-automation-confirm-alert-box
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 9178001c774464429d4394d9d32f1dba7d0ac89fe7443d1dea4c8ee5bbb12e98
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

The action step _Confirm Alert Box_ possesses no outbound variables.

## Wizard

_JavaScript_ pop-ups are a bit difficult to identify. They look slightly different in each browser,
but they always look a bit like system dialogs.
