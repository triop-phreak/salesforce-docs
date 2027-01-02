---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cc2ca1b7123ceb9626816b201b5839ea90e887e7e4961759980ec534ea01937f
title: SObjectDescribeOptions Enum
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-schema/sobjectdescribeoptions/apex-enum-schema-sobjectdescribeoptions.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-enum-schema-sobjectdescribeoptions.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ec9b979ebe0adef6d1300822a18b1c8655352fe1248a38da9a97b8f2274f8cb5
products:
  - Salesforce Platform
---

# SObjectDescribeOptions Enum

A `Schema.SObjectDescribeOptions` enum value is a parameter in the `SObjectType.getDescribe` method.

## Usage

For more information about the method using this enum, see [`getDescribe(options)`](https://developer.salesforce.com/docs/platform/apex-ref/references/sobjecttype/apex-class-schema-sobjecttype.md#getdescribeoptions).

## Enum Values

The following are the values of the `Schema.SObjectDescribeOptions` enum.

| Value      | Description                                                                                                        |
| ---------- | ------------------------------------------------------------------------------------------------------------------ |
| `DEFAULT`  | Either eager-load or lazy-load depending on the API version.                                                       |
| `DEFERRED` | Lazy-load child relationships; do not load all child relationships at the time of first invocation of the method.  |
| `FULL`     | Eager-load all elements of the describe, including child relationships, up-front at the time of method invocation. |

See [`getDescribe(options)`](https://developer.salesforce.com/docs/platform/apex-ref/references/sobjecttype/apex-class-schema-sobjecttype.md#getdescribeoptions).
