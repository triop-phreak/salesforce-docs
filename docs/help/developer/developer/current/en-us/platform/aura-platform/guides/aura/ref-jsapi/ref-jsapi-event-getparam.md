---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c3a97a9a7d446646e0ccbecd5b94abf1ebf0a11c9af781b827aaaa709ca7216c
title: getParam()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/aura-platform/guides/aura/ref-jsapi/ref-jsapi-event-getparam.md
canonical_url: https://developer.salesforce.com/docs/platform/aura-platform/guide/ref-jsapi-event-getparam.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9359eb6413a21f55aea0ca6895988e9a0506ec736682d67160ac4806d7c26293
products:
  - Salesforce Platform
---

# getParam()

Returns the value of an event’s parameter.

## Signature

`getParam(String name)`

## Parameters

**_name_**

Type: `String`

The parameter name. For example, `event.getParam("button") ` returns the value of the pressed mouse button (0, 1, or 2).

## Returns

**Type: `Object`** The parameter value.

