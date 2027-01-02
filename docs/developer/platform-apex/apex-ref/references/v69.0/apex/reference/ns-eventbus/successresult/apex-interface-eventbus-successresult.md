---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 093050002e120d34f534e5d1bd4c9b2900a02585eeedcd0384aba8c24d5d381a
title: SuccessResult Interface
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-eventbus/successresult/apex-interface-eventbus-successresult.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-interface-eventbus-successresult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ea610743bbea436128385e49a24dac7127f09f43d6944f032d8a8aff49e9aad1
products:
  - Salesforce Platform
---

# SuccessResult Interface

Contains the result of an Apex publish callback when the event publishing succeeded. This interface is used as a parameter in the `onSuccess` method of the `EventPublishSuccessCallback` interface.

## Namespace

[EventBus](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-eventbus.md)

-   **[SuccessResult Methods](#successresult-methods)**  


## SuccessResult Methods

The following are methods for `SuccessResult`.

-   **[getEventUuids()](#geteventuuids)**  


    Returns a list of `EventUuid` field values of each platform event that is included in the `EventBus.EventPublishSuccessCallback`.


### `getEventUuids()`

Returns a list of `EventUuid` field values of each platform event that is included in the `EventBus.EventPublishSuccessCallback`.

#### Signature

`public List<String> getEventUuids()`



#### Return Value

Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<[String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)>

