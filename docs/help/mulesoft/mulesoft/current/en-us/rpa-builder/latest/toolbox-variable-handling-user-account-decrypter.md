---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 6099bc3dc34d8ce7e2b03dc5075a395549a57bb4d7b1854c1b8405ce909fc66d
title: User Account Decrypter
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/rpa-builder/latest/toolbox-variable-handling-user-account-decrypter.md
canonical_url: https://docs.mulesoft.com/rpa-builder/latest/toolbox-variable-handling-user-account-decrypter
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 88d3790c05b43776d3857370acd47403163e3c6b306c58af41e2e114454ba08c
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

# User Account Decrypter

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

The action step _User Account Decrypter_ allows you to accept the activity parameter _User Account_
as an inbound variable and further process it as log-in data in the subsequent action steps.

Please note that the username and password are displayed in plain text in the run results, among
other places.

## Properties

The action step _User Account Decrypter_ does not have any properties.

## Inbound Variables

**User Account** Only one activity parameter of the type _User Account_ can be connected to this
action step.

## Outbound Variables

**Username** This variable is output as a string.

**Password** This variable is output as a string.
