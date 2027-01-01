---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0c5cab69ef7dd8b132572305043973b7e56d96a67b75015695db5155826f9308
title: b2bExpress_TemplateConfigData API
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_b2bexpress_templateconfigdata_api_64904.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_b2bexpress_templateconfigdata_api_64904.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f5cb19891a79ee07f1888fbe0401e1038e171b4d8adee1ad885c1d60f6258b53
description: Fetch Vlocity Document Template details for a given configuration.
products:
  - Communications
release: "264"
---
# b2bExpress\_TemplateConfigData API

Fetch Vlocity Document Template details for a given configuration.

## URI

```
/services/apexrest/vlocity_cmt/v1/integrationprocedure/b2bExpress_TemplateConfigData/
```

## HTTP Method

POST

## Request

```
{
	"AggregationLevel": "Member",
	"TemplateCategory": "Proposal",
	"TemplateSubtype": "Summary",
	"TemplateType": "Microsoft Word .DOCX Template"
}
```

## Response

```
{
	"DocumentTemplate": {
		"Id": "a0p5Y00000aFiNyQAK",
		"Name": "B2BExpressProposalMemberSummary",
		"TemplateType": "Microsoft Word .DOCX Template",
		"VersionNumber": 1
	},
	"DocumentTemplates": {
		"Id": "a0p5Y00000aFiNyQAK",
		"Name": "B2BExpressProposalMemberSummary",
		"TemplateType": "Microsoft Word .DOCX Template",
		"VersionNumber": 1
	}
}
```