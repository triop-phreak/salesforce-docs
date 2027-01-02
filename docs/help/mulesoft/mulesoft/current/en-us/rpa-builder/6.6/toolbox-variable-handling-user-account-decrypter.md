---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 9d3bcbd47e0fb5d9354a1c4bf236fc0c2055aca8c2c623181cab8a29c4c22a1d
title: User Account Decrypter
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/rpa-builder/6.6/toolbox-variable-handling-user-account-decrypter.md
canonical_url: https://docs.mulesoft.com/rpa-builder/6.6/toolbox-variable-handling-user-account-decrypter
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 713b90462f906ea553c816c67d1749203d7bd0ebfb3dd7967a2863d0de0d0f0c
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

# User Account Decrypter

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

The Action Step _User Account Decrypter_ allows you to accept the activity parameter _User Account_
as an inbound variable and further process it as log-in data in the subsequent Action Steps.

Please note that the username and password are displayed in plain text in the run results, among
other places.

## Properties

The Action Step _User Account Decrypter_ does not have any properties.

## Inbound Variables

**User Account** Only one activity parameter of the type _User Account_ can be connected to this
Action Step.

## Outbound Variables

**Username** This variable is output as a string.

**Password** This variable is output as a string.
