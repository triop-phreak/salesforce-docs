---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8af3e4a4d8228f4bef74554ea8e435974b751b7588def6559b34029f0fe0ce7b
title: Visited Party Attributes Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/retail-api/requests/connect-requests-visited-party-attribute.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-requests-visited-party-attribute.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1017527f5f66670bf73de194dd97a19bf007e5ad74c6e4c46a283ddea237a670
products:
  - Life Sciences
---

# Visited Party Attributes Input

Input representation of the visiting party. For example, for a medical device visit, the visiting party can be the surgeon and the anesthesiologist.

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`primary`|Boolean|Indicates whether the contact of the visited party is a primary contact (`true`) or not (`false`).|Optional|55.0|
|`user`|String|ID of the person from the customer account being visited.|Optional|55.0|

