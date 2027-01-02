---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e0dcec5b9df7f1cb8396fa6283792b68490539dffb1f3f0b959bc564eab96511
title: EventRelayConfig
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-eventrelayconfig.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-eventrelayconfig.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7be250e84c6fb7314bcb242418f6edbb08f2bd0c96b17dc93477800296a4e0d4
products:
  - Salesforce Platform
---
# EventRelayConfig

Represents the configuration of an event relay, which relays platform events and change data capture events from Salesforce to Amazon EventBridge.

## Version

Introduced in API version 54.0.

## Supported Calls

`describeSObjects()`, `query()`, `retrieve()`

## Special Access Rules
- - To retrieve or query this object, you must have the View Setup and Configuration permission.
- This object is read-only. To configure an event relay, use [EventRelayConfig](https://developer.salesforce.com/docs/atlas.en-us.api_tooling.meta/api_tooling/tooling_api_objects_eventrelayconfig.htm) in Tooling API or [EventRelayConfig](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_eventrelayconfig.htm) in Metadata API.

## Fields

### DestinationResourceName

- **Type:** string
- **Properties:** Filter, Group, Sort
- **Description:** The developer name of the named credential, which stores the AWS account information. The `destinationResourceName` value contains the `callout:` prefix. For example: `callout:MyRelayNamedCredential`

### DeveloperName

- **Type:** string
- **Properties:** Filter, Group, Sort
- **Description:** Required. The unique name of the object in the API. This name can contain only underscores and alphanumeric characters, and must be unique in your org. It must begin with a letter, not include spaces, not end with an underscore, and not contain two consecutive underscores. In managed packages, this field prevents naming conflicts on package installations. With this field, a developer can change the object’s name in a managed package and the changes are reflected in a subscriber’s organization. Label is **Record Type Name**. This field is automatically generated, but you can supply your own value if you create the record using the API.

### EventChannel

- **Type:** picklist
- **Properties:** Filter, Group, Restricted picklist, Sort
- **Description:** The full name of the event channel used in the event relay. For example: `MyRelayChannel__chn`

### Language

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** The language of the EventRelayConfig.
- **Possible values:**
  - **da** — da — Danish
  - **de** — de — German
  - **en_US** — en_US — English
  - **es** — es — Spanish
  - **es_MX** — es_MX — Spanish (Mexico)
  - **fi** — fi — Finnish
  - **fr** — fr — French
  - **it** — it — Italian
  - **ja** — ja — Japanese
  - **ko** — ko — Korean
  - **nl_NL** — nl_NL — Dutch
  - **no** — no — Norwegian
  - **pt_BR** — pt_BR — Portuguese (Brazil)
  - **ru** — ru — Russian
  - **sv** — sv — Swedish
  - **th** — th — Thai
  - **zh_CN** — zh_CN — Chinese (Simplified)
  - **zh_TW** — zh_TW — Chinese (Traditional)

### MasterLabel

- **Type:** string
- **Properties:** Filter, Group, Sort
- **Description:** Label for the EventRelayConfig. In the UI, this field is Event Relay Config.

### NamespacePrefix

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The namespace prefix associated with this object. Each Developer Edition organization that creates a managed package has a unique namespace prefix. Limit: 15 characters. You can refer to a component in a managed package by using the `namespacePrefix__componentName` notation.

The namespace prefix can have one of the following values:

- In Developer Edition organizations, the namespace prefix is set to the namespace prefix of the organization for all objects that support it. There is an exception if an object is in an installed managed package. In that case, the object has the namespace prefix of the installed managed package. This field’s value is the namespace prefix of the Developer Edition organization of the package developer.
- In organizations that are not Developer Edition organizations, `NamespacePrefix` is only set for objects that are part of an installed managed package. There is no namespace prefix for all other objects.

### RelayOption

- **Type:** textarea
- **Properties:** Nillable
- **Introduced:** API version 56.0
- **Description:** A JSON-encoded string that contains an option for resuming an event relay after the system recovers from an error. This option is used if the event relay can't resume after the last relayed event. The options available are:

- `"{\"ReplayRecovery\":\"LATEST\"}"`—(Default) Start relaying events from new events received in the event bus. Use this option if you aren’t interested in missed events while the relay was down.
- `"{\"ReplayRecovery\":\"EARLIEST\"}"`—Resend all events stored in the event bus and relay new events thereafter. The event bus stores events for up to three days. Use this option if you want to reprocess all stored events and catch up on missed events.

### State

- **Type:** picklist
- **Properties:** Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** The execution state of the event relay.
- **Possible values:**
  - **RUN** — RUN — The event relay is running and actively relaying event messages from Salesforce to Amazon EventBridge.
  - **PAUSE** — PAUSE — An administrator paused the event relay. No events are relayed to Amazon EventBridge during this status. All current state information is saved.
  - **STOP** — STOP — (Default) The event relay is stopped and no events are relayed to Amazon EventBridge. All current state information is deleted.

### UsageType

- **Type:** picklist
- **Properties:** Defaulted on create, Filter, Group, Restricted picklist, Sort
- **Introduced:** API version 58.0
- **Description:** Reserved for future use.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [EventRelayConfigChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md): Introduced in API version 54.0.

