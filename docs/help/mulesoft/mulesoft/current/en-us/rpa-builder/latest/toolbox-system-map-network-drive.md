---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 0aa0d5549bdb4dc29886a012468f8d159e2d268fc7c144eab13d01811fe82d24
title: Map Network Drive
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/rpa-builder/latest/toolbox-system-map-network-drive.md
canonical_url: https://docs.mulesoft.com/rpa-builder/latest/toolbox-system-map-network-drive
source_site: docs.mulesoft.com
content_type: documentation
content_hash: e10aae4755588292e4a3a519d13d926ebfc8d133f2f1c16ce1a3978507dab888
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

# Map Network Drive

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

This action step lets you map and unmap any network location and any drive letter.

## Properties

**Drive** The drive letter to map the network location to. Or, if you selected _Unmap Drive_, the
drive letter to unmap.

**Login required** Activate if the network location is password protected.

**Network Path** The path of the network location you want to map.

**Password** The password required to access the network location. Only applicable if _Login
required_ is selected.

**Unmap drive** Select this if you want to unmap a drive instead of mapping it.

**Username** The username required to access the network location. Only applicable if _Login
required_ is activated.

**Warning if already mapped** Normally, an error is thrown if you try to map a drive that is already
mapped. Activate this if you only want a warning instead.

## Inbound Variable

**Network Path** The path of the network location you want to map.

## Outbound Variables

The action step _Map Network Drive_ possesses no outbound variables.
