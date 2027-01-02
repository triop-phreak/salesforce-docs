---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2df41002115c15d16c1accaa930834ee94e7ffc258c5514796178bc4ec601e1e
title: edit(serviceOrderEditInput)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-pkg-exchange/isvforce/guides/apex-coa-serviceorderedit-edit.md
canonical_url: https://developer.salesforce.com/docs/platform/isvforce/guide/apex-coa-serviceorderedit-edit.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 30c91fdd5c46261366f48d3cd545d84613f7b05b91ac0ab0742a9b4a0b9e7fa8
products:
  - AppExchange
---

# `edit(serviceOrderEditInput)`

Provides an entry point to edit orders that you’ve submitted to Salesforce Partner Operations. You can edit only orders that haven’t been processed.

## Signature

`global static List<COA_ServiceOrderEdit.COA_ServiceOrderEditOutput> edit(List<COA_ServiceOrderEdit.COA_ServiceOrderEditInput> serviceOrderEditInput)`

## Parameters

- _serviceOrderEditInput_

    - : Type: List\<COA_ServiceOrderEdit.COA_ServiceOrderEditInput>

      List of wrapper classes to pass as input for the edit operation



## Return Value

Type: List\<COA_ServiceOrderEdit.COA_ServiceOrderEditOutput>

