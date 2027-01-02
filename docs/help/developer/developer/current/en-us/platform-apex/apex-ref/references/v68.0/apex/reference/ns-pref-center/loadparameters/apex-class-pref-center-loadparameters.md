---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d74303d0992975dc9a0d100c122b70f1c8e8233b6c9c9f021ab885c1fa0a9d94
title: LoadParameters Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-pref-center/loadparameters/apex-class-pref-center-loadparameters.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-pref-center-loadparameters.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3f047ff65e20d3a4440fc793e770c69f08569c0283a06d703bf38e743ec88c97
products:
  - Salesforce Platform
---

# LoadParameters Class

Contains methods to retrieve record Id information for parameters passed into the load-form handler.

## Namespace

[Pref_center](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-pref-center.md)

## Example


```apex
String userId = loadParams.getRecordId();

User user = [SELECT Id, AboutMe FROM User WHERE id=:userId WITH USER_MODE];
```

-   **[LoadParameters Methods](#loadparameters-methods)**  


## LoadParameters Methods

The following are methods for `LoadParameters`.

-   **[getRecordId()](#getrecordid)**  


    Returns the untokenized version of the record Id.


### `getRecordId()`

Returns the untokenized version of the record Id.

#### Signature

`public String getRecordId()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

