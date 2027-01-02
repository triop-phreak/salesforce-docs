---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: de25630fb18aaccf8fb29bd7f4aa3bb505ddc6744e9eb537a15934af66ff6a39
title: Using the MRU Sync Down Target
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/mobile-sdk/mobile-sdk/guides/entity-framework-sync-down-target-mru.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-sdk/guide/entity-framework-sync-down-target-mru.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4414db77e887daede81fd64ee78d7bb278b1a7cb9eaf614d3b06e37150c9bdaf
products:
  - Mobile App
---
# Using the MRU Sync Down Target

To retrieve the most recently viewed records for a specific Salesforce object in your org, use the MRU sync down target.

The MRU sync down target returns only the most recently viewed records for the given object, as determined by the Salesforce API.

## Configuration File Usage

For the `"target"` property, specify the following values.

### Target Properties

- "type":"mru"

  - :

- "fieldList": Array of \<string>

  - : List of fields to sync.

- "objectType": \<string>

  - : Name of a Salesforce object.

## iOS APIs

- Swift

  - : Class: `MruSyncDownTarget`

    ```swift
    MruSyncDownTarget.newSyncTarget(objectType: String, fieldlist: [Any])
    ```

- Objective-C

  - : Class: `SFMruSyncDownTarget`

    ```objc
    + (SFMruSyncDownTarget*) newSyncTarget:(NSString*)objectType fieldlist:(NSArray*)fieldlist;

    ```

## Android APIs

- Kotlin

  - : Class: `MruSyncDownTarget`

    ```kotlin
    public MruSyncDownTarget(fieldlist: List<String>, objectType: String)
    ```

- Java

  - : Class: `MruSyncDownTarget`

    ```java
    public MruSyncDownTarget(List<String> fieldlist, String objectType)
    ```

## Example

```json
{
  "syncs": [
    {
      "syncName": "syncDownMruContacts",
      "syncType": "syncDown",
      "soupName": "contacts",
      "target": {
        "type": "mru",
        "fieldlist": [
          "FirstName",
          "LastName",
          "Title",
          "MobilePhone",
          "Email",
          "Department",
          "HomePhone"
        ],
        "object": "Contact"
      },
      "options": { "mergeMode": "OVERWRITE" }
    },
    {
      "syncName": "syncUpContacts",
      "syncType": "syncUp",
      "soupName": "contacts",
      "target": {
        "createFieldlist": [
          "FirstName",
          "LastName",
          "Title",
          "MobilePhone",
          "Email",
          "Department",
          "HomePhone"
        ]
      },
      "options": {
        "fieldlist": [
          "Id",
          "FirstName",
          "LastName",
          "Title",
          "MobilePhone",
          "Email",
          "Department",
          "HomePhone"
        ],
        "mergeMode": "LEAVE_IF_CHANGED"
      }
    }
  ]
}
```
