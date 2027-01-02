---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0aed0657fe97c00743224a18f8413a9e483d7a3731813e4c1ccf823667609405
title: ConversationChannelDefinition
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-tooling/references/v69.0/tooling-objects-general/tooling-api-objects-conversationchanneldefinition.md
canonical_url: https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-api-objects-conversationchanneldefinition.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0ba49d280ca31dce74a20a50db71aab4f0cc2a93c52fe4afdad846afc6173922
products:
  - Salesforce Platform
---

# ConversationChannelDefinition

Represents a configurable definition of a conversation channel that’s implemented for Interaction Service for Bring Your Own Channel for Messaging and Bring Your Own Channel for CCaaS messaging channels. This object is available in API version 60.0 and later.


## Supported SOAP API Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Supported REST API Methods

`DELETE, GET, HEAD, PATCH, POST, Query`

## Special Access Rules

To access this object, Interaction Service must be configured. Access to tooling objects requires Salesforce admin privileges or the Customize Application permission.

## Fields

### CapabilitiesSupportsCustomChannelParameters

- **Type**: boolean
- **Properties**: Filter
- **Description**: Indicates whether admins can configure custom parameters and parameter mappings for messaging channels. Custom parameters and parameter mappings are used to pass additional information at runtime to Omni-Channel flows. The default value is _false_. Available in API version 61.0.

### CapabilitiesSupportsDoubleOptInConsent

- **Type**: boolean
- **Properties**: Filter
- **Description**: Indicates whether the channel supports (_true_) the Double Opt-In consent level. The default value is _false_. If set to true, then `capabilitiesSupportsExplicitConsent` must also be set to true. This field is optional and isn’t supported for Bring Your Own Channel for Messaging. It's only supported for Bring Your Own Channel for CCaaS.

### CapabilitiesSupportsExplicitConsent

- **Type**: boolean
- **Properties**: Filter
- **Description**: Indicates whether the channel supports (_true_) the Explicit Opt-In consent level. This field is optional.

### CapabilitiesSupportsImplicitConsent

- **Type**: boolean
- **Properties**: Filter
- **Description**: Indicates whether the channel supports (_true_) the Implicit Opt-In consent level. This value is required and must always be set to true.
- **Default value**: `false`

### CapabilitiesSupportsIsoCountryCode

- **Type**: boolean
- **Properties**: Filter
- **Description**: Indicates whether the channel supports (_true_) ISO country codes.
- **Default value**: `false`

### CapabilitiesSupportsKeywords

- **Type**: boolean
- **Properties**: Filter
- **Description**: Indicates whether the channel supports (_true_) keywords.
- **Default value**: `false`

### ConnectedAppOauthLink

- **Type**: string
- **Properties**: Filter, Group, Sort
- **Description**: DO NOT SET OR CHANGE THIS VALUE. This value is automatically generated. This field represents the OAuth link for the external client app (ECA) or connected app if the ConnectedAppType is `Partner`. This is a string identifier to the ECA or connected app containing the partner Org ID and the consumer ID minus the key prefixes.

### ConnectedAppType

- **Type**: picklist
- **Properties**: Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort
- **Description**: The owner of the external client app (ECA) or connected app used to manage authentication between Salesforce Interaction Service and the Messaging or CCaaS partner’s system.

  If set to _Partner_, the partner creates the ECA or connected app and includes it in their managed package. If set to _Customer_, the admin creates the ECA or connected app.

  Available in API version 62.0.

- **Default value**: `Partner`
- **Possible values**:

  - `Partner`
  - `Customer`

### ConsentOwner

- **Type**: picklist
- **Properties**: Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort
- **Description**: The system the customer uses to manage consent levels.

  For example, if set to _Salesforce_, consent levels are managed by the Salesforce system. If set to _Partner_, consent levels are managed by the partner’s telephony or Contact Center as a Service system.

  For Bring Your Own Channel for Messaging, this value must be set to _Salesforce_.

- **Default value**: `Salesforce`
- **Possible values**:

  - `Partner`
  - `Salesforce`

### ConversationVendorInfo

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The _ConversationVendorInfo.developerName_ used to link this record to the ConversationVendorInfo record. For example, PartnerName.

### customEventChnlAddrIdField

- **Type**: picklist
- **Properties**: Filter, Group, Restricted picklist, Sort
- **Description**: The mapping field that points to the custom field used to point to the `ChannelAddressIdentifier` field.

  This field is deprecated in API version 60.0 and will be removed in API version 61.0. Use a combination of `customEventTypeField` and `customEventPayloadField` instead.

### CustomEventPayloadField

- **Type**: picklist
- **Properties**: Filter, Group, Restricted picklist, Sort
- **Description**: The mapping field that points to the custom field used to point to the `Payload` field in the format _\<orgNamespace\>_\_\__\<CustomFieldName\>_\_\_c. This is the API name of the custom Payload field in the custom platform event. For example, `devorg__Payload__c`.

### customEventRecipientField

- **Type**: picklist
- **Properties**: Filter, Group, Restricted picklist, Sort
- **Description**: The mapping field that points to the custom field used to point to the Recipient field.

  This field is deprecated in API version 60.0 and will be removed in API version 61.0. Use a combination of `customEventTypeField` and `customEventPayloadField` instead.

### CustomEventTypeField

- **Type**: picklist
- **Properties**: Filter, Group, Nillable, Restricted picklist, Sort
- **Description**: The mapping field that points to the custom field used to point to the Platform event type (EventType) field, in the format _\<orgNamespace\>_\_\__\<CustomFieldName\>_\_\_c. This is the API name of the custom EventType field in the custom platform event. For example, `devorg__EventType__c`.

### CustomIconId

- **Type**: reference
- **Properties**: Filter, Group, Nillable, Sort
- **Description**: For Bring Your Own Channel for Messaging and Bring Your Own Channel for CCaaS, this field represents the name of the status resource image used to identify the channel integration, such as a channel logo. For the best results, set the image size to 50px x 50px and save the image in SVG file format. This field is optional. Available in API version 61.0 and later.

  This field is a relationship field.

- **Relationship Name**: CustomIcon
- **Refers To**: StaticResource

### CustomerConnectedAppOauthLink

- **Type**: string
- **Properties**: Filter, Group, Nillable, Sort
- **Description**: DO NOT SET OR CHANGE THIS VALUE. This value is automatically generated. This field represents the OAuth link for the external client app (ECA) or connected app created by an admin if the ConnectedAppType is `Customer`. Available in API version 62.0.

### CustomPlatformEvent

- **Type**: picklist
- **Properties**: Filter, Group, Restricted picklist, Sort
- **Description**: The API name of the custom platform event created for the Interaction Service API in the format _\<orgNamespace\>_\_\__\<CustomPlatformEventName\>_\_\_e. For example, `devorg__TestEvent__e`.

### DeveloperName

- **Type**: string
- **Properties**: Filter, Group, Sort
- **Description**: The unique name of the custom metadata type object in the API in the format _\<Prefix\>_\__\<ConversationChannelDefinition\>_, where _Prefix_ matches the prefix you gave to the name of the Interaction Service external client app or connected app. For example, Partner1_ChannelDefinition1, where Partner1 is the prefix and ChannelDefinition1 is the given name.

### EventCapabilitiesIsInboundAcknwOptionExposed

- **Type**: boolean
- **Properties**: Filter
- **Description**: Indicates whether the partner supports read receipts and delivery receipts for inbound messages (`true`) or whether the partner doesn’t support these inbound acknowledgments and the functionality is hidden from the Salesforce admin in the Messaging settings (`false`).

  This field is available in API version 65.0 and later. Use this field instead of `IsInboundReceiptsEnabled`.

- **Default value**: `false`

### EventCapabilitiesIsProgressIndicatorOptExposed

- **Type**: boolean
- **Properties**: Filter
- **Description**: Indicates whether the partner supports progress indicators for AI agents (`true`) or whether the partner doesn’t support them and the functionality is hidden from the Salesforce admin in the Messaging settings (`false`).

  This field is available in API version 65.0 and later.

- **Default value**: `false`

### EventCapabilitiesIsRoutingWorkResultSupported

- **Type**: boolean
- **Properties**: Filter
- **Description**: Indicates whether the Routing Work Result event is sent as a Custom Platform event (`true`) or not (`false`).

  This field is available in API version 65.0 and later. Use this field instead of `IsRoutingWorkResultEnabled`.

- **Default value**: `false`

### EventCapabilitiesIsTypingIndicatorOptionHidden

- **Type**: boolean
- **Properties**: Filter
- **Description**: Indicates whether the partner doesn’t support typing indicators for outbound messages and the functionality is hidden from the Salesforce admin in the Messaging settings (`true`) or whether outbound typing indicators are supported by the partner (`false`). , meaning the outbound typing indicator feature is supported by default. To disable the outbound typing indicator feature, set this value to `true`.

  This field is available in API version 65.0 and later. Use this field instead of `IsTypingIndicatorDisabled`.

- **Default value**: `false`

### FullName

- **Type**: string
- **Properties**: Create, Group, Nillable
- **Description**: The full name of the associated ConversationChannelDefinition object in Metadata API. The full name is in the format ???\_??? and can include a namespace prefix.

  Query this field only if the query result contains no more than one record. Otherwise, an error is returned. If more than one record exists, use multiple queries to retrieve the records. This limit protects performance.

### IsConferenceSupported

- **Type**: boolean
- **Properties**: Defaulted on create, Filter, Group, Sort
- **Description**: Indicates whether the partner supports conferencing for Bring Your Own Channel (`true`), or not (`false`). With conferencing, more than two participants are allowed in a messaging session. The default is `false`.

  This field is available in API version 64.0 and later.

### IsInboundReceiptsEnabled

- **Type**: boolean
- **Properties**: Defaulted on create, Filter, Group, Sort
- **Description**: Indicates whether the partner supports read receipts and delivery receipts for inbound messages (`true`) or whether the partner doesn’t support these inbound acknowledgements and the functionality is hidden from the Salesforce admin in the Messaging settings (`false`).

  Available in API versions 63.0 to 65.0. In API version 66.0 and later, this field is removed. Use `EventCapabilitiesIsInboundAcknwOptionExposed` instead.

- **Default value**: `false`

### IsRoutingWorkResultEnabled

- **Type**: boolean
- **Properties**: Defaulted on create, Filter, Group, Sort
- **Description**: Indicates whether the Routing Work Result event is sent as a Custom Platform event or not.

  Available in API versions 64.0 and 65.0. In API version 66.0 and later, this field is removed. Use `EventCapabilitiesIsRoutingWorkResultSupported` instead.

- **Default value**: `false`

### IsTypingIndicatorDisabled

- **Type**: boolean
- **Properties**: Defaulted on create, Filter, Group, Sort
- **Description**: Indicates whether the partner doesn’t support typing indicators for outbound messages and the functionality is hidden from the Salesforce admin in the Messaging settings (`true`) or whether outbound typing indicators are supported by the partner (`false`). , meaning the outbound typing indicator feature is supported by default. To disable the outbound typing indicator feature, set this value to `true`.

  Available in API versions 63.0 to 65.0. In API version 66.0 and later, this field is removed. Use `EventCapabilitiesIsTypingIndicatorOptionHidden` instead.

- **Default value**: `false`

### ManageableState

- **Type**: ManageableState enumerated list
- **Properties**: Filter, Group, Nillable, Restricted picklist, Sort
- **Description**: Indicates the manageable state of the specified component that is contained in a package:

  - `beta`—Managed-Beta
  - `deleted`—Managed-Proposed-Deleted
  - `deprecated`—Managed-Proposed-Deprecated
  - `deprecatedEditable`—SecondGen-Installed-Deprecated
  - `installed`—Managed-Installed
  - `installedEditable`—SecondGen-Installed-Editable
  - `released`—Managed-Released
  - `unmanaged`—Unmanaged

### MasterLabel

- **Type**: string
- **Properties**: Filter, Group, Sort
- **Description**: The UI label name for the custom metadata type object in the API. This name appears in several places in the UI, so include the partner channel name for easy identification. For example, Channel Definition 1.

### MaxParticipantsForCnfrOverride

- **Type**: int
- **Properties**: Filter, Group, Nillable, Sort
- **Description**: Specifies the limit for how many participants can be in a messaging conference. If set, this field overrides the platform limit for the number of participants in a conference. If not set, the limit defaults to the messaging platform limit of how many participants can be in a messaging conference at one time.

  This field is available in API version 64.0 and later.

### Metadata

- **Type**: complexvalue
- **Properties**: Create, Nillable, Update
- **Description**: Metadata about the standard or custom object. Details are available in the CustomObject entry in the metadata namespace in the Tooling API WSDL.

  Query this field only if the query result contains no more than one record. Otherwise, an error is returned. If more than one record exists, use multiple queries to retrieve the records. This limit protects performance.

### NamespacePrefix

- **Type**: string
- **Properties**: Filter, Group, Nillable, Sort
- **Description**: The namespace prefix that is associated with this object. Each Developer Edition org that creates a managed package has a unique namespace prefix. Limit: 15 characters. You can refer to a component in a managed package by using the _namespacePrefix_\_\__componentName_ notation. The namespace prefix can have one of the following values.


    -   In Developer Edition orgs, `NamespacePrefix` is set to the namespace prefix of the org for all objects that support it, unless an object is in an installed managed package. In that case, the object has the namespace prefix of the installed managed package. This field’s value is the namespace prefix of the Developer Edition org of the package developer.
    -   In orgs that are not Developer Edition orgs, `NamespacePrefix` is set only for objects that are part of an installed managed package. All other objects have no namespace prefix.
    `NamespacePrefix` is null if the publisher is Salesforce.

### RoutingOwner

- **Type**: picklist
- **Properties**: Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort
- **Description**: The system the customer uses to manage routing for Bring Your Own Channel for Messaging or Bring Your Own Channel for CCaaS.

  For example, if set to _Salesforce_, routing is managed by the Salesforce system. If set to _Partner_, routing is managed by the partners telephony system or partner CCaaS system.

  For Bring Your Own Channel for Messaging, this value must be set to _Salesforce_.

- **Default value**: `Salesforce`
- **Possible values**:

  - `Partner`
  - `Salesforce`
