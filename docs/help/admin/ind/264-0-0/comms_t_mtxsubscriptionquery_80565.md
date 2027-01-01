---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ce9dd0ce8be1deb8a1e8ab14e01282f176ffee743ead4331448243717d120e9f
title: MtxSubscriptionQuery (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_mtxsubscriptionquery_80565.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_mtxsubscriptionquery_80565.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e71827b4c6706faa074fbe36facc44205cddc0c21d9d7f886398b0ded5fab754
description: This Matrixx API gets the purchases and recharge information for a subscription from the Matrixx instance.
products:
  - Communications
release: "264"
---
# MtxSubscriptionQuery (Managed Package)

This Matrixx API gets the purchases and recharge information for a subscription from the Matrixx instance.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/communications/images/media_package_icon.png) _This feature is part of the Communications Cloud managed package._

## Sample Request

To get the service usage information:

```
{
	"endpoint": "callout:Matrixx/subscription/ExternalId+Sub-66378263-71ef-8a4d-e138-8cba79e9ffd9/events",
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