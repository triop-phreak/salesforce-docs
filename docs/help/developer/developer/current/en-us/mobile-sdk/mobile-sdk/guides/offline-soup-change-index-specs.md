---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4bc716c8f2c285a187b0567efe595541e00a170ac6c2e181852ac46011419b0a
title: Change Existing Index Specs on a Soup
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/mobile-sdk/mobile-sdk/guides/offline-soup-change-index-specs.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-sdk/guide/offline-soup-change-index-specs.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 73f0d980611d18d64328bdd7fc01ac9b1c583b62e1864c131b1a200effa7a614
products:
  - Mobile App
---
# Change Existing Index Specs on a Soup

To change existing index specs, call the applicable soup alteration method.

Keep these important performance tips in mind when reindexing data:

- The `reIndexData` argument is optional, because reindexing can be expensive. When `reIndexData` is set to false, expect your throughput to be faster by an order of magnitude.
- Altering a soup that already contains data can degrade your app’s performance. Setting `reIndexData` to true worsens the performance hit.
- As a performance guideline, expect the `alterSoup()` operation to take one second per 1000 records when `reIndexData` is set to true. Individual performance varies according to device capabilities, the size of the elements, and the number of indexes.
- `alterSoup()` and `reindexSoup()` perform better for conversion to, or creation of, JSON1 index specs than for other index spec types.
- Insert performance tends to be faster with JSON1 index specs.
- Database size is smaller with JSON1 index specs.
- Query performance is typically unaffected by JSON1 index specs.
- Other SmartStore operations must wait for the soup alteration to complete.
- If the operation is interrupted—for example, if the user exits the application—the operation automatically resumes when the application reopens the SmartStore database.

## Changing Index Specs with External Storage

If you’ve registered a soup to use the external storage feature, use the `alterSoup` methods described in [Alter a Soup with External Storage](https://developer.salesforce.com/docs/platform/mobile-sdk/guide/offline-altersoup-external.md).

## Hybrid Apps

In hybrid apps, call:

```javascript
navigator.smartstore.alterSoup(soupName, indexSpecs, reIndexData, successCallback, errorCallback);
```

In addition to success and error callbacks, this function takes the following arguments:

**Parameters**

| Parameter Name | Argument Description                                                                                           |
| -------------- | -------------------------------------------------------------------------------------------------------------- |
| `soupName`     | String. Pass in the name of the soup.                                                                          |
| `indexSpecs`   | Array. Pass in the set of index entries in the index specification.                                            |
| `reIndexData`  | Boolean. Indicate whether you want the function to re-index the soup after replacing the index specifications. |

The success callback supports a single parameter that contains the soup name. For example:

```javascript
function(soupName) { alert("Soup " + soupName +
    " was successfully altered"); }
```

The following example demonstrates a simple soup alteration. To start, the developer defines a soup that’s indexed on `name` and `address` fields, and then upserts an agent record.


```javascript
navigator.smartstore.registerSoup("myAgents", [
  { path: 'name', type: 'string' },
  { path: 'address', type: 'string' },]);
navigator.smartstore.upsertSoupEntries("myAgents", [
  { name: 'James Bond', address: '1 market st', agentNumber: "007" },]);
```


When time and experience show that users really wanted to query their agents by "agentNumber" rather than `address`, the developer decides to drop the index on `address` and add an index on `agentNumber`.


```javascript
navigator.smartstore.alterSoup("myAgents", [{path:'name',type:'string'}, {path:'agentNumber', type:'string'}], true);
```


**note:** If the developer sets the `reIndexData` parameter to false, a query on `agentNumber` does not find the already inserted entry (”James Bond”). However, you can query that record by `name`. To support queries by `agentNumber`, you’d first have to call `navigator.smartstore.reIndexSoup("myAgents", ["agentNumber"])`


## Android Native Apps

In an Android native app, call:

```java
public void alterSoup(String soupName, IndexSpec [] indexSpecs, boolean reIndexData) throws JSONException
```

## iOS Native Apps

Objective-C:

```nolang
- (BOOL) alterSoup:(NSString*)soupName withIndexSpecs:(NSArray*)indexSpecs reIndexData:(BOOL)reIndexData;
```

In Swift, use the Objective-C method.
