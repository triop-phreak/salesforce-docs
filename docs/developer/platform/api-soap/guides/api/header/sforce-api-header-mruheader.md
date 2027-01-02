---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2a499bb13bea070f9812f28abb4eee5db1ed794bb1722f0ca79805a31d16e003
title: MruHeader
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-soap/guides/api/header/sforce-api-header-mruheader.md
canonical_url: https://developer.salesforce.com/docs/platform/api/guide/sforce-api-header-mruheader.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fcbb437aadb94b5723439c731e370037ebd5b8746c795f10607bc70b35abd081
products:
  - Salesforce Platform
---

# MruHeader

In API version 7.0 and later, the [`create()`](https://developer.salesforce.com/docs/platform/api/calls/sforce-api-calls-create.md), [`update()`](https://developer.salesforce.com/docs/platform/api/calls/sforce-api-calls-update.md), and [upsert()](https://developer.salesforce.com/docs/platform/api/calls/sforce-api-calls-upsert.md) calls do not update the list of most recently used (MRU) items in the Recent Items section of the sidebar in the Salesforce user interface unless this header is used. Be advised that using this header to update the Recent Items list may negatively impact performance.

## API Calls

`create()`, [`merge()`](https://developer.salesforce.com/docs/platform/api/calls/sforce-api-calls-merge.md), [`query()`](https://developer.salesforce.com/docs/platform/api/calls/sforce-api-calls-query.md), [`retrieve()`](https://developer.salesforce.com/docs/platform/api/calls/sforce-api-calls-retrieve.md), `update()`, `upsert()`

## Fields

### `updateMru`

**Type:** boolean

**Description:** Indicates whether to update the list of most recently used items (`true`) or not (`false`). For `retrieve()`, if the result has only one row, the MRU is updated to the ID of the retrieve result. For `query()`, if the result has only one row and the ID field is selected, the MRU is updated to the ID of the query result.

## Sample Code—Java

This sample turns on the MRU list update option by setting the `MruHeader` to `true`. Next, it creates an account.



```codesegment
public void mruHeaderSample() {
  connection.setMruHeader(true);
  Account account = new Account();
  account.setName("This will be in the MRU");
  try {
    SaveResult[] sr = connection.create(new SObject[]{account});
    System.out.println("ID of account added to MRU: " +
      sr[0].getId());
  } catch (ConnectionException ce) {
    ce.printStackTrace();
  }
}
```
