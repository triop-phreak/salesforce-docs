---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d16de489b53a50ad072728b664bb76d58950bde37a754269addf0ea80c802dd4
title: LoadParameters Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-pref-center/loadparameters/apex-class-pref-center-loadparameters.md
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

