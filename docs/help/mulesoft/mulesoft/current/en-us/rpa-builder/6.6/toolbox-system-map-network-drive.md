---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 713c8825bc0d541b70c055f0fff7a87c0e0515c2fd392d25e97189d1f84a0578
title: Map Network Drive
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/rpa-builder/6.6/toolbox-system-map-network-drive.md
canonical_url: https://docs.mulesoft.com/rpa-builder/6.6/toolbox-system-map-network-drive
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 139e8b184b3209c408e7b0c9ba3ace48e5b8143b8723045db32590bff493b8c2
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

# Map Network Drive

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

This _Action Step_ lets you map and unmap any network location and any drive letter.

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

The Action Step _Map Network Drive_ possesses no outbound variables.
