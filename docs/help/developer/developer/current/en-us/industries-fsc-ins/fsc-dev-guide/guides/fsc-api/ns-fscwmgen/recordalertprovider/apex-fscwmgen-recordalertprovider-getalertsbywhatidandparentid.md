---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 69482a31315cc3a7de61186bdfad6a289db6ed9ef7d0dd27bbc7262df139200a
title: getAlertsByWhatIdAndParentId(var1, var2)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/ns-fscwmgen/recordalertprovider/apex-fscwmgen-recordalertprovider-getalertsbywhatidandparentid.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/apex-fscwmgen-recordalertprovider-getalertsbywhatidandparentid.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 49da6397dd6087ce26e1384fe25ba2d4af712791566415784a758c4abfc53447
products:
  - Financial Services
---

# `getAlertsByWhatIdAndParentId(var1, var2)`

Retrieve record alerts by both the Salesforce record ID and the related parent ID.

**note:** This method aggregates alerts associated with PersonAccount and FinancialAccount. For example, `getRecordByWhatId` on PersonAccount returns all alerts related to the person account, all alerts related to the person's financial accounts, and all alerts related to financial account transactions for each financial account.

It returns alerts in the following basic structure for `whatId` and `parentId`.

|What Id|Parent Id|Subject|Description|
|-------|---------|-------|-----------|
|Person AccountId|null|Text1|Text2|
|Financial AccountId|null|Text3|Text4|
|Financial TransactionId|Financial AccountId|Text5|Text6|

## Signature

`public List<fscwmgen.RecordAlertInfo> getAlertsByWhatIdAndParentId(String var1, String var2)`



## Parameters

- _var1_

    - : Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)

      Specify the related parent ID.

- _var2_

    - : Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)

      Specify the Salesforce record ID.

## Return Value

Type: List\<[fscwmgen.RecordAlertInfo](https://developer.salesforce.com/docs/industries/fsc-dev-guide/recordalertinfo/apex-class-fscwmgen-recordalertinfo.md)>

