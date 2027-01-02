---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: df72e161ec99f48ad5bb6c962f8c6c1648708cf6ae162400f278c8ad84c5155f
title: Event Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-txnsecurity/event/apex-class-txnsecurity-event.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-txnsecurity-event.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ee126501dacc7c5e8280c1f3cd3a8f88dc1e988c620c84432530305792fd706e
products:
  - Salesforce Platform
---

# Event Class

Contains event information that the `evaluate` method uses to evaluate a transaction security policy.

## Namespace

[TxnSecurity](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-txnsecurity.md)

## Usage

The Event class contains the information needed to determine if the event triggers a Transaction Security policy. Not all class attributes are used for every type of event.

**tip:** The `EventClass` interface applies only to Legacy Transaction Security, which is a retired feature as of Summer '20. Use the `EventCondition` interface instead of the `EventClass` interface.

-   **[Event Constructors](#event-constructors)**  

-   **[Event Properties](#event-properties)**  


## Event Constructors

The following is the constructor for `Event`.

-   **[Event()](#event)**  


    Creates an instance of the `TxnSecurity.Event` class.


### Event()

Creates an instance of the `TxnSecurity.Event` class.

#### Signature

`public Event()`



## Event Properties

The following are properties for `Event`.

-   **[action](#action)**  


    Specifies the action being taken on the resource for an Entity event. For example, a Login IP resource for an Entity event could have an `action` of `create`. The `action` attribute is not used by any other event type.

-   **[data](#data)**  


    Contains data used by actions. For example, `data` for a login event includes the login history ID. Returns a map whose keys are the type of event data, like `SourceIp`.

-   **[entityId](#entityid)**  


    The ID of any entity associated with the event. For example, the `entityId` of a DataExport event for an Account object contains the Account ID.

-   **[entityName](#entityname)**  


    The name of the object the event acts on.

-   **[organizationId](#organizationid)**  


    The ID of the Salesforce org where the event occurred.

-   **[resourceType](#resourcetype)**  


    The type of resource for the event. For example, an AccessResource event could have a Connected Application as a resource type. Not all event types have resources.

-   **[timeStamp](#timestamp)**  


    The time the event occurred.

-   **[userId](#userid)**  


    Identifies the user that caused the event.


### action

Specifies the action being taken on the resource for an Entity event. For example, a Login IP resource for an Entity event could have an `action` of `create`. The `action` attribute is not used by any other event type.

#### Signature

`public String action {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### data

Contains data used by actions. For example, `data` for a login event includes the login history ID. Returns a map whose keys are the type of event data, like `SourceIp`.

#### Signature

`public Map<String,String> data {get; set;}`



#### Property Value

Type: [Map](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/map/apex-methods-system-map.md#map-class)\<[String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class), [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)>

The following table lists all the available data types. Not all types appear with all event types. The data type values are always string representations. For example, the `isApi` value is a string in the map, but is actually a Boolean value. Convert the value from a string to its true type this way: `Boolean.valueOf(event.data.get('isApi'));`

|Key Name|True Value Type|Events Supported|
|--------|---------------|----------------|
|ActionName|`String` Values are:<ul><li>Convert</li><li>Delete</li><li>Insert</li><li>Undelete</li><li>Update</li><li>Upsert</li></ul>|Entity|
|ApiType|`String` (Enum manifested as a String)|DataExport, Login|
|Application|`String`|AccessResource, DataExport|
|ClientId|`String` (ID of the client)|DataExport|
|ConnectedAppId|`String` (ID of the Connected App)|AccessResource, DataExport|
|ExecutionTime|milliseconds|DataExport|
|IsApi|`Boolean`|DataExport|
|IsScheduled|`Boolean`|DataExport|
|LoginHistoryId|`String`|DataExport, Login|
|NumberOfRecords|`Integer`|DataExport|
|PolicyId|`String` (ID of the current policy)|All events|
|SessionLevel|`String` (Enum manifested as a String. Values include `STANDARD` and `HIGH_ASSURANCE`)|AccessResource|
|SourceIp|`String` (IPV4 Address)|AccessResource|
|UserName|`String`|Entity|

### entityId

The ID of any entity associated with the event. For example, the `entityId` of a DataExport event for an Account object contains the Account ID.

#### Signature

`public String entityId {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### entityName

The name of the object the event acts on.

#### Signature

`public String entityName {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### organizationId

The ID of the Salesforce org where the event occurred.

#### Signature

`public String organizationId {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### resourceType

The type of resource for the event. For example, an AccessResource event could have a Connected Application as a resource type. Not all event types have resources.

#### Signature

`public String resourceType {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### timeStamp

The time the event occurred.

#### Signature

`public Datetime timeStamp {get; set;}`



#### Property Value

Type: [Datetime](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/datetime/apex-methods-system-datetime.md#datetime-class)

### userId

Identifies the user that caused the event.

#### Signature

`public String userId {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

