---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 68b247117b311eb1630c1119787ebe8eb5a72ef44d2eed5ba04afd2676235e7d
title: VoiceCallSessionData
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-voicecallsessiondata.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-voicecallsessiondata.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 68320488872e46c0653a5a585fde40728f9efbb359b33d00e0ba6d0df321a585
products:
  - Salesforce Platform
---
# VoiceCallSessionData

Represents a record that stores SIP session metadata for a voice call.

When an inbound SIP INVITE arrives, the Telephony service creates a `VoiceCallSessionData` record associated with the VoiceCall and inserts the SIP header values from the request. The inbound Omni-Channel flow can query this record by `VoiceCallId` to read those headers for routing and context decisions. Customers can also update `DisconnectMethod` and related fields in their escalation or fallback flows to control how Salesforce signals the end of the call to the telephony partner.

## Version

Introduced in API version 67.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules
- Available with Agentforce Voice.

## Fields

### AssertedIdentityInfo

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The value of the SIP P-Asserted-Identity header from the inbound SIP INVITE. A trusted SIP network node uses this header to assert the authenticated identity of the caller, such as a phone number or SIP URI. Use this field in your inbound Omni-Channel flow to make routing decisions. When `DisconnectMethod` is set to `SIP_REFER`, Salesforce includes this value in the SIP REFER signal sent to the telephony partner.

Use the syntax: `["display-name"] <sip:user@host:port;uri-params>` or `<tel:+phoneNumber>`.

### DisconnectMethod

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** The SIP method used to disconnect the call. Set this field in your inbound Omni-Channel flow, escalation flow, or fallback flow to control how Salesforce signals the end of the call to the telephony partner. If this field is null when a failure or unsupported event occurs, Salesforce defaults to `SIP_BYE`.
- **Possible values:**
  - **SIP_BYE** — SIP_BYE
  - **SIP_REFER** — SIP_REFER

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** Auto-generated name for the VoiceCallSessionData record.

Example value: `VCSD-00000001`

### PreferredIdentityInfo

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The value of the SIP P-Preferred-Identity header from the inbound SIP INVITE. Indicates the caller's preferred identity for the network to assert on their behalf. Use this field in your inbound Omni-Channel flow for routing decisions. When `DisconnectMethod` is set to `SIP_REFER`, Salesforce can include this value in the SIP REFER signal sent to the telephony partner.

Use the syntax: `["display-name"] <sip:user@host:port;uri-params>` or `<tel:+phoneNumber>`.

Example value: `"Salesforce" <sip:agent@salesforcedomain.com>`

### PriorityInfo

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The value of the SIP Priority header from the inbound SIP INVITE. Indicates the urgency or priority level of the call request. Use this field for priority-based routing, such as routing emergency calls in enterprise contact center environments.

Example values: `emergency`, `urgent`, `normal`, `non-urgent`

### PrivacyInfo

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The value of the SIP Privacy header from the inbound SIP INVITE. Specifies the privacy services requested by the caller, such as identity masking or caller ID blocking. Use this field to apply appropriate caller privacy handling in your Omni-Channel flow.

Example values: `id`, `full`, `user`, `header`, `session`, `none`

### ReasonInfo

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The value of the SIP Reason header from the inbound SIP INVITE. Provides context for why the request was issued, such as a call forwarding reason or rejection cause. Use this field for troubleshooting call flows.

Use the syntax: `protocol;cause=value;text="description"`.

Example value: `SIP;cause=200;text="Speak with a Human"`

### ReferToUri

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The target URI for a SIP REFER transfer operation. This value must conform to the SIP URI syntax specified in RFC 3261. Set this field in your flow when `DisconnectMethod` is `SIP_REFER` to specify the destination to which the call is transferred. Required when `DisconnectMethod` is `SIP_REFER`.

Use the syntax: `sip:user@host:port;uri-parameters?header-parameters`.

Example value: `sip:+15555551234@123.123.123.123:5061;user=phone`

### ReferredByInfo

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The value of the SIP Referred-By header from the inbound SIP INVITE. Identifies the user or entity that initiated the call transfer. Use this field for audit trails and transfer tracking. When `DisconnectMethod` is `SIP_REFER`, Salesforce can include this value in the SIP REFER signal sent to the telephony partner. If not set, defaults to `Salesforce`.

Use the syntax: `<sip:user@host;referrer-params>`.

Example value: `<sip:+917000012345@123.123.123.123:5061;transport=udp>`

### UserToUserInfo

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The value of the SIP User-to-User (UUI) header from the inbound SIP INVITE. Carries caller context passed between SIP endpoints, such as caller intent, account details, or transaction identifiers. This is the existing authentication and context mechanism; the x-header–based fields in this object provide an alternative for SBCs with character-limit constraints on UUI headers.

Use the syntax: `uui-data;encoding=value`.

Example value: `61314232633344342d353637382d393065662d676831322d696a6b6c6d6e6f7071727374;encoding=hex`

### VoiceCallId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The ID of the associated VoiceCall record. This field is unique within your org. To retrieve a VoiceCallSessionData record from an Omni-Channel flow, query by this field: `SELECT Id FROM VoiceCallSessionData WHERE VoiceCallId = :callId`.

Example reference value is an 18-character Salesforce ID: `0LQ8W0000001234AAA`

This field is a relationship field.
- **Relationship name:** VoiceCall
- **Relationship type:** relationship
- **Refers to:** [VoiceCall](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-voicecall.html)

## Usage

The Telephony service creates one `VoiceCallSessionData` record per call when an inbound SIP INVITE arrives. Each record has a one-to-one relationship with its parent `VoiceCall`.

**Access SIP headers in an inbound flow**

The Telephony service populates the standard SIP header fields (such as `AssertedIdentityInfo` and `UserToUserInfo`) before the inbound Omni-Channel flow executes. Query the record using `VoiceCallId` to retrieve header values for routing and context decisions.

To store additional SIP headers not covered by the standard fields, add custom fields to this object using the convention-based naming approach: replace hyphens in the SIP header name with underscores and append the `__c` suffix. For example, the `X-Account-ID` header maps to a custom field named `X_Account_ID__c`. The Telephony service maps incoming header values to matching custom fields automatically.

**Configure the disconnect method**

Set `DisconnectMethod` in your escalation flow or fallback flow to control whether Salesforce sends `SIP_BYE` or `SIP_REFER` to the telephony partner when the call ends. When using `SIP_REFER`, also set `ReferToUri` to specify the transfer destination.

**Configure a fallback flow**

Set `FallbackFlowApiName` to the API name of an autolaunched flow that should execute when an Agentforce Voice session ends in a failure or unsupported state. The fallback flow has access to `DisconnectReason` and other fields on this record, allowing you to set the appropriate disconnect method per scenario. If `FallbackFlowApiName` is null when a failure occurs, Salesforce defaults to `SIP_BYE`.

