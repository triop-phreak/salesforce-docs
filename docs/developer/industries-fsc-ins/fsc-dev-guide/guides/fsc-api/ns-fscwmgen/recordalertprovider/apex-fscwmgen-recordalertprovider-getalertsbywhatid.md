---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 523f15083a0142a7550a689fe6c25b6f10255cdb91155e681dd28231f65235fd
title: getAlertsByWhatId(var1)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/ns-fscwmgen/recordalertprovider/apex-fscwmgen-recordalertprovider-getalertsbywhatid.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/apex-fscwmgen-recordalertprovider-getalertsbywhatid.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e2a0be2958ccde1d8fecd3f53e5ca1a2c611d0f2ca2b8002fbc65acc2627ceea
products:
  - Financial Services
---

# `getAlertsByWhatId(var1)`

Retrieve record alerts by the Salesforce object record ID.

**note:** This method aggregates alerts associated with PersonAccount and FinancialAccount. For example, `getRecordByWhatId` on PersonAccount returns all alerts related to the person account, all alerts related to the person's financial accounts, and all alerts related to financial account transactions for each financial account.

## Signature

`public List<fscwmgen.RecordAlertInfo> getAlertsByWhatId(String var1)`



## Parameters

- _var1_

    - : Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)

      Specify the Salesforce record ID.

## Return Value

Type: List\<[fscwmgen.RecordAlertInfo](https://developer.salesforce.com/docs/industries/fsc-dev-guide/recordalertinfo/apex-class-fscwmgen-recordalertinfo.md)>

