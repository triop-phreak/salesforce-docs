---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4a39fbfab57aa45c3bde5eab2520c8ad5689ed08f7b406b48a4b1e8b63951a36
title: CallCenter
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-callcenter.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-callcenter.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: dca4be5d2c87e3e4ec66750a7d15859bab058b6ecbda23f1100dadc231e4d27d
products:
  - Salesforce Platform
---

# CallCenter

Represents the Call Center definition used to integrate Salesforce with a third-party computer-telephony integration (CTI) system, a partner telephony system, or partner Contact Center as a Service (CCaaS) system.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

CallCenter components have the suffix `.callCenter` and are stored in the `callCenters` folder.

## Version

Introduced in API version 27.0.

## Special Access Rules

There are no additional access requirements that are specific to this type.

## Fields

### adapterUrl

- **Type:** string
- **Required:** No
- **Description:** Optional field. A URL that points to an adapter.

### contactCenterChannels

- **Type:** [ContactCenterChannel[]](#contactcenterchannel-type)
- **Required:** No
- **Description:** Relates Bring Your Own Channel for Contact Center as a Service (CCaaS) messaging channels to a CallCenter and represents the routing details for a voicemail configuration.

### customSettings

- **Type:** string
- **Required:** No

### displayName

- **Type:** string
- **Required:** Yes
- **Description:** Required.

The display name of this call center.

### displayNameLabel

- **Type:** string
- **Required:** Yes
- **Description:** Required.

The label of the `displayName` field in Call Center setup page.

### internalNameLabel

- **Type:** string
- **Required:** Yes
- **Description:** Required.

The label of the `internalName` field in Call Center setup page.

### sections

- **Type:** [CallCenterSection[]](#callcentersection-type)
- **Required:** No
- **Description:** Custom setup items defined for this call center.

### vendorCallCenterStatusMaps

- **Type:** [VendorCallCenterStatusMap[]](#vendorcallcenterstatusmap-type)
- **Required:** No

### version

- **Type:** string
- **Required:** No
- **Description:** The version of this call center.

## CallCenterItem Type

### Fields

#### label

- **Type:** string
- **Required:** Yes
- **Description:** Required.

The label of the custom setup item.

#### name

- **Type:** string
- **Required:** Yes
- **Description:** Required.

The name of the custom setup item.

#### value

- **Type:** string
- **Required:** Yes
- **Description:** Required.

The value of the custom setup item.

## CallCenterSection Type

### Fields

#### items

- **Type:** [CallCenterItem[]](#callcenteritem-type)
- **Required:** No
- **Description:** Contains the label, name, and value that describe the sections.

#### label

- **Type:** string
- **Required:** Yes
- **Description:** Required.

The label of the section.

#### name

- **Type:** string
- **Required:** Yes
- **Description:** Required.

The name of the section.

## ContactCenterChannel Type

Represents a junction subtype that relates a Bring Your Own Channel for Contact Center as a Service (CCaaS) messaging channel to a CallCenter type for Bring Your Own Channel for CCaaS. This subtype also represents the routing details for a voicemail configuration and routing information for callback requests. This subtype is available in API version 56.0 and later.

### Fields

#### channel

- **Type:** string
- **Required:** Yes
- **Introduced:** API version 60.0
- **Description:** Required.

For Bring Your Own Channel for CCaaS, this field represents the unique ID of the Bring Your Own Channel messaging channel (MessagingChannel) that’s associated with the contact center (CallCenterId).

#### contactCenter

- **Type:** string
- **Required:** Yes
- **Introduced:** API version 60.0
- **Description:** Required.

For Bring Your Own Channel for CCaaS, this field represents the unique ID of the contact center (CallCenterId) that’s associated with the Bring Your Own Channel messaging channel (MessagingChannel).

#### omniCallbackFallbackQueue

- **Type:** string
- **Required:** No
- **Introduced:** API version 65.0
- **Description:** If callbacks are configured for the contact center and the contact center uses Omni-Channel Unified Routing, this field represents the unique ID of the fallback queue to use if contact request routing through an Omni-Channel flow fails. Don't change the value in this field. Instead, configure contact request routing in Lightning Experience.

#### omniCallbackHandler

- **Type:** string
- **Required:** No
- **Introduced:** API version 65.0
- **Description:** If callbacks are configured for the contact center and the contact center uses Omni-Channel Unified Routing, this field represents the unique ID of the flow or queue used to route contact requests. Don't change the value in this field. Instead, configure contact request routing in Lightning Experience.

#### voiceMailFallbackQueue

- **Type:** string
- **Required:** No
- **Description:** If voicemail routing is configured for the contact center, this field represents the unique ID of the fallback queue to use if voicemail routing fails. Don't change the value in this field. Instead, configure voicemail routing in Lightning Experience.

#### voiceMailHandler

- **Type:** string
- **Required:** No
- **Description:** If voicemail routing is configured for the contact center, this field represents the unique ID of the flow used to route voicemails. Don't change the value in this field. Instead, configure voicemail routing in Lightning Experience.

## VendorCallCenterStatusMap Type

### Fields

#### externalStatus

- **Type:** string
- **Required:** Yes

#### servicePresenceStatus

- **Type:** string
- **Required:** Yes

## Declarative Metadata Sample Definition

The following is an example of a CallCenter component:

```
<?xml version="1.0" encoding="UTF-8"?>
<CallCenter xmlns="http://soap.sforce.com/2006/04/metadata">
    <adapterUrl>http://localhost:11000</adapterUrl>
    <displayName>Demo Call Center Adapter</displayName>
    <displayNameLabel>Display Name</displayNameLabel>
    <internalNameLabel>Internal Name</internalNameLabel>
    <sections>
        <items>
            <label>Description</label>
            <name>reqDescription</name>
            <value>Demo Call Center Adapter</value>
        </items>
        <items>
            <label>CTI Connector ProgId</label>
            <name>reqProgId</name>
            <value>DemoAdapter.DemoAdapter.1</value>
        </items>
        <items>
            <label>Version</label>
            <name>reqVersion</name>
            <value>3.0</value>
        </items>
        <items>
            <label>CTI Adapter URL</label>
            <name>reqAdapterUrl</name>
            <value>http://localhost:11000</value>
        </items>
        <label>General Information</label>
        <name>reqGeneralInfo</name>
    </sections>
    <sections>
        <items>
            <label>Outside Prefix</label>
            <name>reqOutsidePrefix</name>
            <value>1</value>
        </items>
        <items>
            <label>Long Distance Prefix</label>
            <name>reqLongDistPrefix</name>
            <value>1</value>
        </items>
        <items>
            <label>International Prefix</label>
            <name>reqInternationalPrefix</name>
            <value>01</value>
        </items>
        <label>Dialing Options</label>
        <name>reqDialingOptions</name>
    </sections>
    <version>4</version>
</CallCenter>
```

For information about the CallCenter definition file, see [Call Center Definition Files](https://developer.salesforce.com/docs/atlas.en-us.210.0.api_cti.meta/api_cti/sforce_api_cti_call_def_file.htm).

