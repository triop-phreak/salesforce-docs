---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9d749634758ae9911c79d92d47c4fde6b10f93714d30a5859ad97282a1b97748
title: SubmitParameters Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-pref-center/submitparameters/apex-class-pref-center-submitparameters.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-pref-center-submitparameters.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7f4a20ed22ef5862fb22c5e0bec56b7230ccac844131fd24c8b1bfb102a5bf64
products:
  - Salesforce Platform
---

# SubmitParameters Class

Retrieve record ID information to use with your submit-form handler.

## Namespace

[Pref_center](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-pref-center.md)

## Example


```apex
String userId = submitParams.getRecordId();

User user = [SELECT Id, AboutMe FROM User WHERE Id=:userId WITH USER_MODE];
```

-   **[SubmitParameters Methods](#submitparameters-methods)**  


## SubmitParameters Methods

The following are methods for `SubmitParameters`.

-   **[getRecordId()](#getrecordid)**  


    Returns the untokenized version of the record ID.


### `getRecordId()`

Returns the untokenized version of the record ID.

#### Signature

`public String getRecordId()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

