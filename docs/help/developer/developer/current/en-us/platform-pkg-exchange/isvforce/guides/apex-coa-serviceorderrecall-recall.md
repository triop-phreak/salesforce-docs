---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 780585e4d456fc5d4aa7477456f13b8213698596e5b38cb4e824f2b7a28ab9fb
title: recall(serviceOrderRecallInput)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-pkg-exchange/isvforce/guides/apex-coa-serviceorderrecall-recall.md
canonical_url: https://developer.salesforce.com/docs/platform/isvforce/guide/apex-coa-serviceorderrecall-recall.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9f51c2b8b2f0caf810fa8c5c0ec329f949bdd7bd946684ccd2860ade4781b3d7
products:
  - AppExchange
---

# `recall(serviceOrderRecallInput)`

Provides an entry point to recall orders that you’ve submitted to Salesforce Partner Operations. You can recall only orders that haven’t been processed.

## Signature

`global static List<COA_ServiceOrderRecall.COA_ServiceOrderRecallOutput> recall(List<COA_ServiceOrderRecall.COA_ServiceOrderRecallInput> serviceOrderRecallInput)`

## Parameters

- _serviceOrderRecallInput_

    - : Type: List\<COA_ServiceOrderRecall.COA_ServiceOrderRecallInput>

      List of wrapper classes to pass as input for the recall operation



## Return Value

Type: List\<COA__ServiceOrderRecall.COA__ServiceOrderRecallOutput>

