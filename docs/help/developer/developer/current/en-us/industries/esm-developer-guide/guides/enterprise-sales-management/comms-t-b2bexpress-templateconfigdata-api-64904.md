---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7e61dbfd0a0d355fb462cd7b1bbf6342b757e9ec03eaaf13ccecfea1c825280b
title: b2bExpress_TemplateConfigData API
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/esm-developer-guide/guides/enterprise-sales-management/comms-t-b2bexpress-templateconfigdata-api-64904.md
canonical_url: https://developer.salesforce.com/docs/industries/esm-developer-guide/guide/comms-t-b2bexpress-templateconfigdata-api-64904.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 78e48bb17c4276f57c9212d7590dd7b1adaac6574738ec55027c4bc1d31a9a37
products:
  - Industry Solutions
---

# b2bExpress_TemplateConfigData API

Fetch Vlocity Document Template details for a given configuration.

## URI


```nolang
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

