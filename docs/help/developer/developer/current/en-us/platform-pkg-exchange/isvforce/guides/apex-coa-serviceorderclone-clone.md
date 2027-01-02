---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d6dee5034c7c604b08048ba8d1dafb3970b61073a03366f5e8d4ee4493b3821c
title: clone(serviceOrderCloneInput)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-pkg-exchange/isvforce/guides/apex-coa-serviceorderclone-clone.md
canonical_url: https://developer.salesforce.com/docs/platform/isvforce/guide/apex-coa-serviceorderclone-clone.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: befe15e772ebf6c659447226caa6d075659f02bd8ae0cb7c1e8c40b53573a292
products:
  - AppExchange
---

# `clone(serviceOrderCloneInput)`

Provides an entry point to clone orders in your org and, optionally, associated line items.

## Signature

`global static List<COA_ServiceOrderClone.COA_ServiceOrderCloneOutput> edit(List<COA_ServiceOrderClone.COA_ServiceOrderCloneInput> serviceOrderCloneInput)`

## Parameters

- _serviceOrderCloneInput_

    - : Type: List\<COA_ServiceOrderClone.COA_ServiceOrderCloneInput>

      List of wrapper classes to pass as input for the clone operation



## Return Value

Type: List\<COA__ServiceOrderClone.COA__ServiceOrderCloneOutput>

