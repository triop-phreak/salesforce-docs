---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 49ffe21856f352bb746a0ebb6d147ec6448dc65b92b7e1a56190a23b3d6fd21d
title: Template Match Output
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/responses/connect-response-template-match-output.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/connect-response-template-match-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e5df74b1c960a70fc3fe9cbc1ecb29d89119a167947271a1ffcbcaca53cf12b5
products:
  - Health
---

# Template Match Output

Output details returning matched document templates.

## Properties

|Property Name|Type|Description|
|-------------|----|-----------|
|`matchedTemplates`|[Matched Template Representation](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/connect-response-matched-template-representation.md)[]|A list of Document AI Automation templates matched to the provided document. Returns an empty list if no match is found.|

