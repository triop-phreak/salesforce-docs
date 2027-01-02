---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0c1f9c4f4830860bf73bf4ca22acd31440e2c5aae91e00628002e770f0974609
title: Record Object Examples
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/canvas-framework/guides/platform-connect/reference/record-object-examples.md
canonical_url: https://developer.salesforce.com/docs/platform/canvas-framework/guide/record-object-examples.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d1b0d38a79aa7903197899d8e99bf6f66def1118b13ef23e84e308155fc17ea7
products:
  - Salesforce Platform
---

# Record Object Examples

These code examples demonstrate how the Record object contains different information depending on whether your canvas app appears in the publisher or the feed.

## Canvas App in the Publisher

If your canvas app appears in the publisher, the Record object contains different information depending on whether the publisher appears on a user record, a group record, or an object record.

- User Record

    - : The Record object `Id` is the `User.Id` and the `Type` is `User`.

      ```nolang
      "record":{
          "attributes":{
              "type":"User",
              "url":"/services/data/v68.0/sobjects/User/001xx000003DGWiABC"
              },
          "Id":"001xx000003DGWiABC"
          }
      
      ```

- Group Record

    - : The Record object `Id` is the `CollaborationGroup.Id` and the `Type` is `CollaborationGroup`.

      ```nolang
      "record":{
          "attributes":{
              "type":"CollaborationGroup",
              "url":"/services/data/v68.0/sobjects/CollaborationGroup/001xx000003DGWiXYZ"
              },
          "Id":"001xx000003DGWiXYZ"
          }
      
      ```

- Object Record

    - : The Record object `Id` is the object `Id` and the `Type` is the object name, for example, `Account`.

      ```nolang
      "record":{
          "attributes":{
              "type":"Account",
              "url":"/services/data/v68.0/sobjects/Account/001xx000003DGWiAAO"
              },
          "Id":"001xx000003DGWiAAO"
          }
      
      ```

## Canvas App in the Feed

If your canvas app appears in the feed, the Record object always contains the feed item information whether the feed is on a user record, a group record, or an object record.

The Record object `Id` is the `FeedItem.Id` and the `Type` is `FeedItem`.

```nolang
"reoord":{
    "attributes":{
        "type":"FeedItem",
        "url":"/services/data/v68.0/sobjects/FeedItem/001xx000003DGWiAAO"
        },
    "Id":"001xx000003DGWiAAO"
    }

```

