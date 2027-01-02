---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: da93d9dca63da874d90b69c25125e4b48fbcb5afdbd2f41dcd14a7bdfad03232
title: EventRelayConfig
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-tooling/references/v69.0/tooling-objects/tooling-eventrelayconfig.md
canonical_url: https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-eventrelayconfig.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e1b5c1812790e3e92eb38a50d8ab9b8d7307eec72432e65a5eb816b777a7ab6e
products:
  - Salesforce Platform
---

# EventRelayConfig

Represents the configuration of an event relay, which relays platform events and change data capture events from Salesforce to Amazon EventBridge.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Version

Introduced in API version 54.0.

## Supported SOAP API Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Supported REST API Methods

`DELETE`, `GET`, `HEAD`, `PATCH`, `POST`, `Query`

## Special Access Rules
- - To retrieve or query this object, you must have the View Setup and Configuration permission.
- To create, update, or delete this object, you must have the Customize Application permission.
- You can update only the `state` and `relayOption` fields and not `eventChannel` or `destinationResourceName`. Update the `state` and `relayOption` fields through the `Metadata` field.

## Fields

### DestinationResourceName

- **Type:** string
- **Required:** No
- **Properties:** Filter, Group, Sort
- **Description:** The developer name of the named credential, which stores the AWS account information. The `destinationResourceName` value contains the `callout:` prefix. For example: `callout:MyRelayNamedCredential`

### DeveloperName

- **Type:** string
- **Required:** No
- **Properties:** Filter, Group, Sort
- **Description:** Required. The unique name of the object in the API. This name can contain only underscores and alphanumeric characters, and must be unique in your org. It must begin with a letter, not include spaces, not end with an underscore, and not contain two consecutive underscores. In managed packages, this field prevents naming conflicts on package installations. With this field, a developer can change the object’s name in a managed package and the changes are reflected in a subscriber’s organization. Label is **Record Type Name**. This field is automatically generated, but you can supply your own value if you create the record using the API.

  **note:** When creating large sets of data, always specify a unique `DeveloperName` for each record. If no `DeveloperName` is specified, performance may slow while Salesforce generates one for each record.

### EventChannel

- **Type:** picklist
- **Required:** No
- **Properties:** Filter, Group, Restricted picklist, Sort
- **Description:** The full name of the event channel used in the event relay. For example: `MyRelayChannel__chn`

### FullName

- **Type:** string
- **Required:** No
- **Properties:** Create, Group, Nillable
- **Introduced:** API version 56.0
- **Description:** The full name of the associated EventRelayConfig in Metadata API. The full name can include a namespace prefix.

Query this field only if the query result contains no more than one record. Otherwise, an error is returned. If more than one record exists, use multiple queries to retrieve the records. This limit protects performance.

### Language

- **Type:** picklist
- **Required:** No
- **Properties:** Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** The language of the EventRelayConfig.
- **Possible values:**
  - **en_US** — English
  - **de** — German
  - **es** — Spanish
  - **fr** — French
  - **it** — Italian
  - **ja** — Japanese
  - **sv** — Swedish
  - **ko** — Korean
  - **zh_TW** — Chinese (Traditional)
  - **zh_CN** — Chinese (Simplified)
  - **pt_BR** — Portuguese (Brazil)
  - **nl_NL** — Dutch
  - **da** — Danish
  - **th** — Thai
  - **fi** — Finnish
  - **ru** — Russian
  - **es_MX** — Spanish (Mexico)
  - **no** — Norwegian

### ManageableState

- **Type:** picklist
- **Required:** No
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** Indicates the manageable state of the specified component that is contained in a package:

- `beta`
- `deleted`
- `deprecated`
- `deprecatedEditable`
- `installed`
- `installedEditable`
- `released`
- `unmanaged`
- **Possible values:**
  - **beta** — beta
  - **deleted** — deleted
  - **deprecated** — deprecated
  - **deprecatedEditable** — deprecatedEditable
  - **installed** — installed
  - **installedEditable** — installedEditable
  - **released** — released
  - **unmanaged** — unmanaged

### MasterLabel

- **Type:** string
- **Required:** No
- **Properties:** Filter, Group, Sort
- **Description:** The label for the event relay, which corresponds to the label of the EventRelayConfig metadata type. The label is displayed in the user interface.

If the label isn't provided in the metadata type, `MasterLabel` is the `DeveloperName` value.

### Metadata

- **Type:** complexvalue
- **Required:** No
- **Properties:** Create, Nillable, Update
- **Introduced:** API version 56.0
- **Description:** The EventRelayConfig’s metadata.

### NamespacePrefix

- **Type:** string
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The namespace prefix associated with this object. Each Developer Edition organization that creates a managed package has a unique namespace prefix. Limit: 15 characters. You can refer to a component in a managed package by using the `namespacePrefix__componentName` notation.

The namespace prefix can have one of the following values:

- In Developer Edition organizations, the namespace prefix is set to the namespace prefix of the organization for all objects that support it. There is an exception if an object is in an installed managed package. In that case, the object has the namespace prefix of the installed managed package. This field’s value is the namespace prefix of the Developer Edition organization of the package developer.
- In organizations that are not Developer Edition organizations, `NamespacePrefix` is only set for objects that are part of an installed managed package. There is no namespace prefix for all other objects.

### RelayOption

- **Type:** textarea
- **Required:** No
- **Properties:** Nillable
- **Introduced:** API version 56.0
- **Description:** A JSON-encoded string that contains an option for resuming an event relay after the system recovers from an error. This option is used if the event relay can't resume after the last relayed event. The options available are:

- `"{\"ReplayRecovery\":\"LATEST\"}"`—(Default) Start relaying events from new events received in the event bus. Use this option if you aren’t interested in missed events while the relay was down.
- `"{\"ReplayRecovery\":\"EARLIEST\"}"`—Resend all events stored in the event bus and relay new events thereafter. The event bus stores events for up to three days. Use this option if you want to reprocess all stored events and catch up on missed events.

### State

- **Type:** picklist
- **Required:** No
- **Properties:** Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** The execution state of the event relay.
- **Possible values:**
  - **RUN** — RUN — The event relay is running and actively relaying event messages from Salesforce to Amazon EventBridge.
  - **STOP** — STOP (default) — (Default) The event relay is stopped and no events are relayed to Amazon EventBridge. All current state information is deleted.
  - **PAUSE** — PAUSE — An administrator paused the event relay. No events are relayed to Amazon EventBridge during this status. All current state information is saved.
  - **DELETE** — DELETE — Reserved for future use.
- **Default value:** STOP

### UsageType

- **Type:** picklist
- **Required:** No
- **Properties:** Defaulted on create, Filter, Group, Restricted picklist, Sort
- **Introduced:** API version 58.0
- **Description:** Reserved for future use.
- **Possible values:**
  - **AMAZON_EVENTBRIDGE** — AMAZON_EVENTBRIDGE (default)
  - **INTERNAL_MANAGED_SUBSCRIPTIONS** — INTERNAL_MANAGED_SUBSCRIPTIONS
  - **INTERNAL_REPLICATION** — INTERNAL_REPLICATION
  - **OTEL_TRACE** — OTEL_TRACE
  - **CUSTOM** — CUSTOM
- **Default value:** AMAZON_EVENTBRIDGE

## Usage

This JSON example is the body of a REST API POST request that creates an event relay named `MyEventRelay`. It includes the optional fields `relayOption` and `state`. The corresponding REST endpoint is `/services/data/v68.0/tooling/sobjects/EventRelayConfig`.

```
{
    "FullName": "Carbon_Comparison_Relay", 
    "Metadata": {
        "destinationResourceName": "callout:AWS_Account",
        "eventChannel": "Carbon_Comparison_Channel__chn",
        “label”: “Carbon Comparison Relay”,
        "relayOption": "{\"ReplayRecovery\":\"LATEST\"}",
        "state": "STOP"
    }
} 
```

