---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 85b21d3d908443c77a10c10009534aa09a176955e91d866a6ddbfe8bef019234
title: b2bExpress_assetConfigData API
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/esm-developer-guide/guides/enterprise-sales-management/comms-t-b2bexpress-assetconfigdata-api-64780.md
canonical_url: https://developer.salesforce.com/docs/industries/esm-developer-guide/guide/comms-t-b2bexpress-assetconfigdata-api-64780.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a5914b854e10938121b53d6ec752c0c3f7d4a0f4f52cfedc98bd0693960f61ce
products:
  - Industry Solutions
---

# b2bExpress_assetConfigData API

Retrieve the information that is displayed on the assets page.

This API is used to store the field and label information that is displayed on the new Assets subtab of the Account page.

## URI


```nolang
/services/apexrest/vlocity_cmt/v1/integrationprocedure/b2bExpress_assetConfigData/
```

## HTTP Method

POST

## Request


```nopage
{}
```

## Response


```nopage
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

