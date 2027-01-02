---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9324dc44273140b22f9d59d8b92f1db39e6b244f3f0529556d1e6899ddabb339
title: EmailMergeFieldService Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/classes/apex-connectapi-emailmergefieldservice-static-methods.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-emailmergefieldservice-static-methods.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ebea2122abed1ea28d5cd0c72b704dd3f4794d3064f4ee8415bd034a96af0d88
products:
  - Salesforce Platform
---

# EmailMergeFieldService Class

Extract a list of merge fields for an object. A merge field is a field you can put in an email template, mail merge template, custom link, or formula to incorporate values from a record.

## Namespace

[ConnectApi](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-classes-connect-api.md)

## EmailMergeFieldService Methods

These methods are for `EmailMergeFieldService`. All methods are static.

-   **[getMergeFields(objectApiNames)](#getmergefieldsobjectapinames)**  


    Extract the merge fields for a specific object.


### `getMergeFields(objectApiNames)`

Extract the merge fields for a specific object.

#### API Version

39.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.EmailMergeFieldInfo getMergeFields(List<String> objectApiNames)`



#### Parameters

- _objectApiNames_

    - : Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<String>

      The API names for the objects being referenced.

#### Return Value

Type: [`ConnectApi.EmailMergeFieldInfo`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-email-merge-field.md#connectapiemailmergefieldinfo)

