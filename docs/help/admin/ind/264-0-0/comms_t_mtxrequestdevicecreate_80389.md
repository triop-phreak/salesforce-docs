---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9b2280b91ae9df21b6a51ebdeda9b2c3cccc682b478d379e2221af79bf099313
title: MtxRequestDeviceCreate (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_mtxrequestdevicecreate_80389.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_mtxrequestdevicecreate_80389.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cf916b8df456ff156e50e18218c157864e0372ef18557c7c69e202ac9dfd1203
description: This Matrixx API creates a device in the Matrixx instance.
products:
  - Communications
release: "264"
---
# MtxRequestDeviceCreate (Managed Package)

This Matrixx API creates a device in the Matrixx instance.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/communications/images/media_package_icon.png) _This feature is part of the Communications Cloud managed package._

## Sample Request

```
{
	"ExternalId": "501299967890397",
	"SubscriberId": "Sub-95b70caa-2087-7446-8359-ef8cc9a3357e",
	"Attr": {
		"AccessNumberArray": ["87779969521"],
		"Imsi": "501299967890397",
		"$": "MtxMobileDeviceExtension"
	},
	"$": "MtxRequestDeviceCreate",
	"DeviceType": "1",
	"Status": "1"
}
```

## Called By

- Workflow: Bulk Upload Preprovisioned Data
    
    - OmniScript: VPL-CreatePreProvisionedData
        
        - Integration Procedure: VPL-BulkPostProcess
            
            - Integration Procedure: VPL-AddSubscription
- Workflow: Explore and Join
    
    - Order Management