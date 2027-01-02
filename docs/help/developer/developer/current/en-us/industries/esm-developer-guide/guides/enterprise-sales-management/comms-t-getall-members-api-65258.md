---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 80d87d442a2cc64315e72f5f875b15d6668cf11c160ea2bc1c5f0e86b74fdace
title: getAll_members API
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/esm-developer-guide/guides/enterprise-sales-management/comms-t-getall-members-api-65258.md
canonical_url: https://developer.salesforce.com/docs/industries/esm-developer-guide/guide/comms-t-getall-members-api-65258.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3241a1855a908159a4ec43d003898b46cd5d0dfcf0959eecb7eb4aeae8dd23f6
products:
  - Industry Solutions
---

# getAll_members API

Get all quote members for a given quote ID.

## URI


```nolang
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

