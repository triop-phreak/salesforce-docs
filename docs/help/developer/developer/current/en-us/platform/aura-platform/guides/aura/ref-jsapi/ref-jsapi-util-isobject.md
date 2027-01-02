---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 91235b6818ccb7b84b4e44130f92d515cb28c7e99a2fd66ffb7ff8c0231ec0c5
title: isObject()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/aura-platform/guides/aura/ref-jsapi/ref-jsapi-util-isobject.md
canonical_url: https://developer.salesforce.com/docs/platform/aura-platform/guide/ref-jsapi-util-isobject.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 12a2871683e127b6d21562a4b7434c7d688f1ce815c96804eb55198e89257558
products:
  - Salesforce Platform
---

# isObject()

Checks whether the specified object is a valid object. A valid object is not a DOM element, is not a native browser class (`XMLHttpRequest`) is not falsey, and is not an array, error, function string or a number.

## Signature

`isObject(Object obj)`

## Parameters

**_obj_:** Type: `Object`. The object to check.

## Returns

**Type: `Boolean`** Returns `true` if the object is a valid object, or `false` otherwise.

