---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d43e927dc77d7a7194e99c8f3a964774c04d7dfdce7d4cdc7a59f0c74ee0e935
title: RenderEmailTemplateBodyResult Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-messaging/renderemailtemplatebodyresult/apex-class-messaging-renderemailtemplatebodyresult.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-messaging-renderemailtemplatebodyresult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fc95c380c869f6c58d7412501c81e1369bab06bdb13b7f802e60327ba1fc479f
products:
  - Salesforce Platform
---

# RenderEmailTemplateBodyResult Class

Contains the results for rendering email templates.

## Namespace

[Messaging](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-messaging.md)

-   **[RenderEmailTemplateBodyResult Methods](#renderemailtemplatebodyresult-methods)**  


## RenderEmailTemplateBodyResult Methods

The following are methods for `RenderEmailTemplateBodyResult`.

-   **[getErrors()](#geterrors)**  


    If an error occurred during the `renderEmailTemplate` method, a `RenderEmailTemplateError` object is returned.

-   **[getMergedBody()](#getmergedbody)**  


    Returns the rendered body text with merge field references replaced with the corresponding record data.

-   **[getSuccess()](#getsuccess)**  


    Indicates whether the operation was successful.


### getErrors()

If an error occurred during the `renderEmailTemplate` method, a `RenderEmailTemplateError` object is returned.

#### Signature

`public List<Messaging.RenderEmailTemplateError> getErrors()`



#### Return Value

Type: List\<Messaging.RenderEmailTemplateError>

### getMergedBody()

Returns the rendered body text with merge field references replaced with the corresponding record data.

#### Signature

`public String getMergedBody()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### getSuccess()

Indicates whether the operation was successful.

#### Signature

`public Boolean getSuccess()`



#### Return Value

Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/boolean/apex-methods-system-boolean.md#boolean-class)

