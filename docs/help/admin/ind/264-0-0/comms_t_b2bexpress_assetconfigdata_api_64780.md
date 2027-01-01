---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5b33b1296742f5aa426230354c6fd955b1710f5628f2470ecebc394cf0f52ee8
title: b2bExpress_assetConfigData API
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_b2bexpress_assetconfigdata_api_64780.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_b2bexpress_assetconfigdata_api_64780.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8296dad4fd2e99108874800c3b26cae1b4d087394c22886024fd391498569ac7
description: Store the information that is displayed on the assets page.
products:
  - Communications
release: "264"
---
# b2bExpress\_assetConfigData API

Store the information that is displayed on the assets page.

This API is used to store the field and label information that is displayed on the new Assets subtab of the Account page.

## URI

```
/services/apexrest/vlocity_cmt/v1/integrationprocedure/b2bExpress_assetConfigData/
```

## HTTP Method

POST

## Request

```
{}
```

## Response

```
{
	"responseData": {
		"columnMap": [{
				"label": "Id",
				"valueMap": "Id.value",
				"visible": false
			},
			{
				"label": "Asset Name",
				"valueMap": "Name",
				"collapsable": true,
				"showAttrs": true
			},
			{
				"label": "Service Account",
				"valueMap": "vlocity_cmt__ServiceAccountId__r.Name"
			},
			{
				"label": "Billing Account",
				"valueMap": "vlocity_cmt__BillingAccountId__r.Name"
			},
			{
				"label": "Service Identifier",
				"valueMap": "vlocity_cmt__ServiceIdentifier__c.value"
			},
			{
				"label": "Contract",
				"valueMap": "vlocity_cmt__ContractId__r.ContractNumber"
			},
			{
				"label": "Recurring Total",
				"valueMap": "vlocity_cmt__RecurringTotal__c.value",
				"dataType": "Currency",
				"align": "right"
			},
			{
				"label": "One Time Total",
				"valueMap": "vlocity_cmt__OneTimeTotal__c.value",
				"dataType": "Currency",
				"align": "right"
			},
			{
				"label": "Status",
				"valueMap": "vlocity_cmt__ProvisioningStatus__c.value"
			}
		],
		"displayActionOptions": [{
				"label": "Change to Quote",
				"value": "Quote"
			},
			{
				"label": "Change to Order",
				"value": "Order"
			}
		],
		"tableGroupFilterOptions": [
			"Name",
			"ServiceAccountId__r",
			"BillingAccountId__r",
			"Contract__c",
			"ProvisioningStatus__c"
		],
		"excludeRepititiveColumnDataKeys": [
			"vlocity_cmt__BillingAccountId__r",
			"vlocity_cmt__ServiceAccountId__r",
			"vlocity_cmt__ProvisioningStatus__c"
		]
	}
}
  
```