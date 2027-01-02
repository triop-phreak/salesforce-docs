---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a9b9998a75208a8b4419bb952b191979ca1280efcc2bb5561d3d0c00ff379029
title: Playbook Version Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/clm-developer/guides/contract-lifecycle-mgmt/requests/connect-requests-playbook-version-input.md
canonical_url: https://developer.salesforce.com/docs/revenue/clm-developer/guide/connect-requests-playbook-version-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 641151566b02a7b285cf4d72c042c63789584986d0535fe04ed5340a1559b943
products:
  - Salesforce Contracts
---

# Playbook Version Input

Input representation for creating a playbook version.

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`contentDocument​Id`|String|ID of the content document.|Required|68.0|
|`description`|String|Description of the playbook version.|Optional|68.0|
|`playbookId`|String|ID of the playbook.|Required|68.0|

## JSON Example


```nolang

{
  "playbookId" : "0RDxx0000004C92GAE",
  "description" : "Initial version of the contract playbook",
  "contentDocumentId" : "069xx0000004C92GAE"
}
```

