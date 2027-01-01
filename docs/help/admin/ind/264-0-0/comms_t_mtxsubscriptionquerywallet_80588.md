---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 37f00cdeb3d71a6462f47dd414850c2a3e7872458c89530ffd64f0119ba27370
title: MtxSubscriptionQueryWallet (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_mtxsubscriptionquerywallet_80588.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_mtxsubscriptionquerywallet_80588.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 03a0975a3fc1a9694b740f05cf5756fd166032e28329348cf9baada16897ad42
description: This Matrixx API gets the services usage information, such as voice, text, and data usage, for a subscription from the Matrixx instance.
products:
  - Communications
release: "264"
---
# MtxSubscriptionQueryWallet (Managed Package)

This Matrixx API gets the services usage information, such as voice, text, and data usage, for a subscription from the Matrixx instance.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/communications/images/media_package_icon.png) _This feature is part of the Communications Cloud managed package._

## Sample Request

To get the service usage information:

```
{
	"endpoint": "callout:Matrixx/subscription/ExternalId+Sub-66378263-71ef-8a4d-e138-8cba79e9ffd9/wallet",
	"headers": {
		"Content-type": "application/json;charset=UTF-8"
	}
}
```

- HTTP Path: /service/subscriber/ExternalId+%SubscriptionNumber%
- HTTP Method: GET
- Named Credential: Matrixx

## Called By

- Workflow: Agent Console