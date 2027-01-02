---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3aeac6371c9dd55227bc8569746895a08596fb67f6cb66abdd8760d0502057dd
title: submit(serviceOrderSubmitInput)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-pkg-exchange/isvforce/guides/apex-coa-serviceordersubmit-submit.md
canonical_url: https://developer.salesforce.com/docs/platform/isvforce/guide/apex-coa-serviceordersubmit-submit.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c4b0e03e80c6eb8ee8b1bc777ab287cd7c6e3c8bed4c1f075f85d468ff20b135
products:
  - AppExchange
---

# `submit(serviceOrderSubmitInput)`

Provides an entry point for submitting orders to Salesforce Partner Operations.

## Signature

`global static List<COA_ServiceOrderSubmit.COA_ServiceOrderSubmitOutput> submit(List<COA_ServiceOrderSubmit.COA_ServiceOrderSubmitInput> serviceOrderSubmitInput)`

## Parameters

- _serviceOrderSubmitInput_

    - : Type: List\<COA_ServiceOrderSubmit.COA_ServiceOrderSubmitInput>

      List of wrapper classes to pass as input for the submit operation



## Return Value

Type: List\<COA_ServiceOrderSubmit.COA_ServiceOrderSubmitOutput>

