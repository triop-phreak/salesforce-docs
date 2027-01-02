---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5b4f22dfd78bbc6bed4349e07caea4fa34cf4197f7200a38a1092c47c2c168be
title: getAlertsByParentId(var1)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/ns-fscwmgen/recordalertprovider/apex-fscwmgen-recordalertprovider-getalertsbyparentid.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/apex-fscwmgen-recordalertprovider-getalertsbyparentid.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4d83d226853f4a9c099480ec29ff68347afb55d4944442f68765d0e8cccc2034
products:
  - Financial Services
---

# `getAlertsByParentId(var1)`

Retrieve record alerts by the parent ID.

**note:** This method aggregates alerts associated with PersonAccount and FinancialAccount. For example, `getRecordByParentId` on PersonAccount returns all alerts related to the person account, all alerts related to the person's financial accounts, and all alerts related to financial account transactions for each financial account.

## Signature

`public List<fscwmgen.RecordAlertInfo> getAlertsByParentId(String var1)`



## Parameters

- _var1_

    - : Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)

      Specify the parent ID.

## Return Value

Type: List\<[fscwmgen.RecordAlertInfo](https://developer.salesforce.com/docs/industries/fsc-dev-guide/recordalertinfo/apex-class-fscwmgen-recordalertinfo.md)>

