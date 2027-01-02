---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a18219d39fc47c5582759efff17074403ccac60b0e6249e4289e0bca822a88f5
title: FailureResult Interface
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-eventbus/failureresult/apex-interface-eventbus-failureresult.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-interface-eventbus-failureresult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 88ebcf8b93d0dd054e04d7e4dd08fcf513f19752ee258cae0e9eba7018dbde02
products:
  - Salesforce Platform
---

# FailureResult Interface

Contains the result of an Apex publish callback when the event publishing failed. This interface is used as a parameter in the `onFailure` method of the `EventPublishFailureCallback` interface.

## Namespace

[EventBus](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-eventbus.md)

-   **[FailureResult Methods](#failureresult-methods)**  


## FailureResult Methods

The following are methods for `FailureResult`.

-   **[getEventUuids()](#geteventuuids)**  


    Returns a list of `EventUuid` field values of each platform event that is included in `EventBus.EventPublishFailureCallback`.


### `getEventUuids()`

Returns a list of `EventUuid` field values of each platform event that is included in `EventBus.EventPublishFailureCallback`.

#### Signature

`public List<String> getEventUuids()`



#### Return Value

Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<[String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)>

