---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 41a2df056007124446527bd4ea79c3a5d58fa95d50eaa567b6427a1584745d63
title: Using the SOQL Sync Down Target
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/mobile-sdk/mobile-sdk/guides/entity-framework-sync-down-target-soql.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-sdk/guide/entity-framework-sync-down-target-soql.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5b3b740ea08dda4be52cb7af866d4acbf2ecbe4440c2a958dad703239cc95def
products:
  - Mobile App
---
# Using the SOQL Sync Down Target

If you can define a SOQL query that selects everything required for a business need, the SOQL target is your simplest sync down option. This target takes a SOQL query and optional supporting arguments.

Mobile Sync wraps the SOQL query you provide as a REST request and sends it to Salesforce.

## Configuration File Usage

For the `"target"` property, specify the following values.

### Target Properties

- "type":"soql"

  - :

- "query": \<string>

  - : The SOQL query.

- "idFieldName": \<string>

  - : (Optional) Name of a custom ID field. If you provide `"idFieldName"`, Mobile Sync uses the field with the given name to get the ID of the record. For example, if you specify `"idFieldName":"AcmeId"`, Mobile Sync obtains the record’s ID from the `AcmeId` field instead of the default `Id` field.

- "modificationDateFieldName": \<string>

  - : (Optional) Name of the field containing the last modification date for the record. If you provide `modificationDateFieldName`, Mobile Sync uses the field with this name to compute the `maxTimestamp` value that `startFetch` uses to resync the records. Default field name is `lastModifiedDate`.

- "maxBatchSize": \<integer>

  - : (Optional) Proposed number of records to obtain in each fetch operation. If you provide a `maxBatchSize` value, Mobile Sync uses it to suggest the maximum number of records to be returned by each fetch operation. The actual number of records fetched can be more or less than the given value. Actual runtime batch sizes can depend on performance concerns, number of matching records, or a LIMIT specified in the query.

## iOS APIs

- Swift

  - : Class: `SoqlSyncDownTarget`

    ```swift
    SoqlSyncDownTarget.newSyncTarget(_ query:String) → Self
    ```

    ```swift
    SoqlSyncDownTarget.newSyncTarget(_ query:String, maxBatchSize size:Int) → Self
    ```

- Objective-C

  - : Class: `SFSoqlSyncDownTarget`

    ```objc
    + (SFSoqlSyncDownTarget*) newSyncTarget:(NSString*)query;
    + (SFSoqlSyncDownTarget*) newSyncTarget:(NSString*)query
        maxBatchSize:(NSInteger) maxBatchSize;

    ```

## Android APIs

- Kotlin

  - : Class: `SoqlSyncDownTarget`

    ```kotlin
    public fun SoqlSyncDownTarget(query: String)
    public fun SoqlSyncDownTarget(idFieldName: String, modificationDateFieldName: String,
        query: String)
    public fun SoqlSyncDownTarget(idFieldName: String, modificationDateFieldName: String,
        query: String, maxBatchSize: int)
    ```

- Java

  - : Class: `SoqlSyncDownTarget`

    ```java
    public SoqlSyncDownTarget(String idFieldName, String modificationDateFieldName,
        String query)
    public SoqlSyncDownTarget(String idFieldName, String modificationDateFieldName,
        String query, int maxBatchSize)
    ```

## Example



```nolang

{
  "syncs": [
    {
      "syncName": "syncDownContacts",
      "syncType": "syncDown",
      "soupName": "contacts",
      "target": {"type":"soql", "query":"SELECT FirstName, LastName, Title,
           MobilePhone, Email, Department, HomePhone FROM Contact LIMIT 10000",
           "maxBatchSize":500},
      "options": {"mergeMode":"OVERWRITE"}
    },
    {
      "syncName": "syncUpContacts",
      "syncType": "syncUp",
      "soupName": "contacts",
      "target": {"createFieldlist":["FirstName", "LastName", "Title", "MobilePhone",
          "Email", "Department", "HomePhone"]},
      "options": {"fieldlist":["Id", "FirstName", "LastName", "Title", "MobilePhone",
          "Email", "Department", "HomePhone"], "mergeMode":"LEAVE_IF_CHANGED"}
    }
  ]
}
```

