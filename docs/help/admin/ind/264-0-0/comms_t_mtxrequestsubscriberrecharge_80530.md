---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c265e60ee170bba18bbc6ec196092a2654ca71d029be6489e6097bd38f335736
title: MtxRequestSubscriberRecharge (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_mtxrequestsubscriberrecharge_80530.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_mtxrequestsubscriberrecharge_80530.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cafd15b67bf2921d33d717ef5df4822653571ca7249d50a94c24e58d6dd053ee
description: This Matrixx API updates the balance of a subscription in the Matrixx instance.
products:
  - Communications
release: "264"
---
# MtxRequestSubscriberRecharge (Managed Package)

This Matrixx API updates the balance of a subscription in the Matrixx instance.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/communications/images/media_package_icon.png) _This feature is part of the Communications Cloud managed package._

## Sample Request

To get the updated balance:

```
{
	"body": {
		"$": "MtxRequestSubscriberRecharge",
		"BalanceResourceId": 1
	},
	"endpoint": "callout:Matrixx/subscriber/ExternalId+Sub-d10206ba-6fca-0076-b29c-87e641869536/recharge/10",
	"headers": {}
}
```

- HTTP Path: /service/subscriber/ExternalId+%SubscriptionNumber%
- HTTP Method: GET
- Named Credential: Matrixx

## Called By

- Workflow: Top-Up Cash Balance
    
    - OmniScript: VCPS-CashAndBundleTopUps
        
        - Integration Procedure: VCPS-GetProductMappingAndUpdateMatrixxWrapper
            
            - Integration Procedure: VCPS-UpdateMatrixxBalanceForCashTopup