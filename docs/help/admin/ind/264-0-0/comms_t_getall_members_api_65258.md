---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2aaee8acb803d1241741cdfaef1a86babc19dd402285c89623ef8d49dae8d738
title: getAll_members API
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_getall_members_api_65258.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_getall_members_api_65258.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 16a8931dd2fa64d62f05ed7e3bb6a2170672b429f10a4800e0986dcc3d2ad0e4
description: Get all quote members for a given quote ID.
products:
  - Communications
release: "264"
---
# getAll\_members API

Get all quote members for a given quote ID.

## URI

```
/services/apexrest/vlocity_cmt/v1/integrationprocedure/getAll_members/
```

## HTTP Method

POST

## Request

```
 {
 	"SalesQuoteId": "0Q03h000000TuXGCA0"
 }
```

## Response

```
{
	"Members": [{
			"Id": "a5X5w000002KqC9EAK",
			"QuoteId__c": "0Q05w000001sayRCAQ",
			"Title__c": "VP",
			"Address1__c": "Suite 415",
			"Name": "Mary Sommer",
			"MemberType__c": "Location",
			"StreetAddress__c": "123 Main St",
			"State__c": "CA",
			"PostalCode__c": "94102",
			"MSISDN__c": "1234564567",
			"LastName__c": "Sommer",
			"FirstName__c": "Mary",
			"Email__c": "msommer@test.com",
			"Country__c": "USA",
			"City__c": "San Francisco"
		},
		{
			"UpsertSuccess": true,
			"Id": "a5X5w000002KqCAEA0",
			"QuoteId__c": "0Q05w000001sayRCAQ",
			"Title__c": "EVP",
			"Address1__c": "Suite 415",
			"Name": "Tom Hanks",
			"MemberType__c": "Subscriber",
			"StreetAddress__c": "1480 SantaClara St",
			"State__c": "CA",
			"PostalCode__c": "95050",
			"MSISDN__c": "123456489",
			"LastName__c": "Hanks",
			"FirstName__c": "Tom",
			"Email__c": "thanks@test.com",
			"Country__c": "USA",
			"City__c": "Santa Clara"
		}
	]
}
```