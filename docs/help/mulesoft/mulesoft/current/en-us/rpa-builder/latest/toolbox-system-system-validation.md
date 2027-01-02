---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 16cbfa0aa23c3901831e612ad4cec4649132ce63ecb2e63649268c11bd7eef98
title: System Validation
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/rpa-builder/latest/toolbox-system-system-validation.md
canonical_url: https://docs.mulesoft.com/rpa-builder/latest/toolbox-system-system-validation
source_site: docs.mulesoft.com
content_type: documentation
content_hash: a68ea6aaccc35395d46ab4d310a2027ad67e9c5fd3bb43d974a99122ab70f9b7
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

# System Validation

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

_System Validation_ compares various parameters (see Section **Checking System Parameters**) between
the system the _Workflow_ was created on and the system where it is executed. It does not have any
additional properties on the _Properties grid_.

## Properties

_System Validation_ has no further properties_._

## Variables

_System Validation_ possesses no variables.

## Wizard

The wizard shows a list of all system parameters that are available to be checked; these can all be
selected separately. The _Compare Value_ column shows the current value that will be checked
against. Click _Reset_ to set the value to the system’s current value. Finally, you can choose what
happens when two values differs. You can either select to display an _Info_, _Warning,_ or _Error_
message, or set an actual _Error State_ that causes the _Workflow_ to fail and throw a warning or
error. For example, you could prevent a system with a different desktop resolution from executing
the _Workflow_.
