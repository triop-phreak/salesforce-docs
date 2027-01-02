---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bef44d2a983b11744674eb76a620f6fff1b9e520154d9ca9cc6241f6b70d296f
title: create_NewGroupAssignMembers API
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/esm-developer-guide/guides/enterprise-sales-management/comms-t-create-newgroupassignmembers-api-65045.md
canonical_url: https://developer.salesforce.com/docs/industries/esm-developer-guide/guide/comms-t-create-newgroupassignmembers-api-65045.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4f71d73a594a56b8108bbda854763668768a8e31280df269b6f39dbde7ebd7b3
products:
  - Industry Solutions
---

# create_NewGroupAssignMembers API

Create a group and assign members to it in a single call.

## URI


```nolang
/services/apexrest/vlocity_cmt/v1/integrationprocedure/create_NewGroupAssignMembers/

```

## HTTP Method

POST

## Request

```
{
	"GroupName": "G2",
	"MemberType": "Location",
	"SalesQuoteId": "0Q04x000000t8uYCAQ",
	"Members": [{
			"Id": "a5o4x000000t9fgAAA"
		},
		{
			"Id": "a5o4x000000t9fhAAA"
		}
	]
}

```

## Response

```
{
	"GroupName": "G2",
	"QuoteGroupId": "a454x000000Y6DIAA0",
	"SalesQuoteId": "0Q04x000000t8uYCAQ"
}

```

