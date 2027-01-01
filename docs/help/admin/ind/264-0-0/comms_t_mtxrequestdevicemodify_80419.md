---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5c1a604ea8b050bf4b617be1b22cd07cf9a8c93621270251e65c83a585275e51
title: MtxRequestDeviceModify (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_mtxrequestdevicemodify_80419.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_mtxrequestdevicemodify_80419.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 72f9d1e1f3190c509afc32aad9c891bf3197416331aa60e2e07bb3c1e351418c
description: This Matrixx API updates device in the Matrixx instance. This API is used to suspend or resume a device. This API is always called from Order Management.
products:
  - Communications
release: "264"
---
# MtxRequestDeviceModify (Managed Package)

This Matrixx API updates device in the Matrixx instance. This API is used to suspend or resume a device. This API is always called from Order Management.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/communications/images/media_package_icon.png) _This feature is part of the Communications Cloud managed package._

## Sample Request

To suspend a device:

```
{
	"ExternalId": "501234567890257",
	"Status": "3",
	"$": "MtxRequestDeviceModify"
}
```

To resume a device:

```
{
	"ExternalId": "501234567890257",
	"Status": "1",
	"$": "MtxRequestDeviceModify"
}
```

## Called By

- Workflow: Manage Lost or Stolen Device/SIM
    
    - Order Management