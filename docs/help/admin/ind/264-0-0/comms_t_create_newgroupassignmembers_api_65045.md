---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 673170b0697e4ac0d66a1e7f4da5777f2d09aa023bfa1d370c34b1ef6c25220d
title: create_NewGroupAssignMembers API
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_create_newgroupassignmembers_api_65045.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_create_newgroupassignmembers_api_65045.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bb09e80a2650586d4cb79d550c6fdba735ef8a08efec69358742c48caf3f3cfe
description: Create a group and assign members to it in a single call.
products:
  - Communications
release: "264"
---
# create\_NewGroupAssignMembers API

Create a group and assign members to it in a single call.

## URI

```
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