---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5978ad9a9fb394b86989c17597562f162e18a3aac3e3e60b2ce04156acb7ca22
title: MtxRequestSubscriberCreate (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_mtxrequestsubscribercreate_80437.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_mtxrequestsubscribercreate_80437.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 513849ffd1a224d942f960b84089a66bf212da3eeb66050bce0affb2c59bf3dd
description: This Matrixx API creates a subscription in the Matrixx instance.
products:
  - Communications
release: "264"
---
# MtxRequestSubscriberCreate (Managed Package)

This Matrixx API creates a subscription in the Matrixx instance.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/communications/images/media_package_icon.png) _This feature is part of the Communications Cloud managed package._

## Sample Request

```
{
	"ExternalId": "Sub-95b70caa-2087-7446-8359-ef8cc9a3357e",
	"$": "MtxRequestSubscriberCreate",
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