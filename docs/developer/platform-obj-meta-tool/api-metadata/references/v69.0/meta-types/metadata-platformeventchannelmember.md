---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1361f960f6097cc1a6a14874bc7aa76cbf646355d26e5a966254611ce92bf6b4
title: PlatformEventChannelMember
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-platformeventchannelmember.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-platformeventchannelmember.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7d72753268a73f1289d0d1e96d0d83fa428879fbeba58aafa3f1f7b48bf8a9bc
products:
  - Salesforce Platform
---
# PlatformEventChannelMember

Represents an entity selected for Change Data Capture notifications on a standard or custom channel, or a platform event selected on a custom channel.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

PlatformEventChannelMember components have the suffix `.platformEventChannelMember` and are stored in the `platformEventChannelMembers` folder.

## Version

Introduced in API version 47.0.

## Special Access Rules

You must have the Customize Application permission to deploy and retrieve this type.

## Fields

### enrichedFields

- **Type:** [EnrichedField[]](#enrichedfield-type)
- **Required:** No
- **Introduced:** API version 51.0
- **Description:** One or more fields selected for Change Data Capture Enrichment. A non-empty enriched field is added to an update or delete change event even when not changed. For more information, see [Enrich Change Events with Extra Fields When Subscribed with CometD](https://developer.salesforce.com/docs/atlas.en-us.change_data_capture.meta/change_data_capture/cdc_enrich_intro.htm) in the Change Data Capture Developer Guide.

### eventChannel

- **Type:** string
- **Required:** Yes
- **Description:** Required. The name of a channel. For the standard channel, the name is `ChangeEvents`. For a custom channel, the name is in this format: `MyChannel__chn`.

### filterExpression

- **Type:** string
- **Required:** No
- **Introduced:** API version 56.0
- **Description:** An expression that is used to filter the stream of events and deliver only the events that match specific criteria. The filter expression can contain one or more field-value expressions. The filter expression format is based on SOQL and supports a subset of SOQL operators and field types.

For example, this filter expression delivers only events that contain the City__c field with a value of 'San Francisco'. `City__c = 'San Francisco'`

For more information, see [Filter Your Stream of Platform Events with Custom Channels ](https://developer.salesforce.com/docs/atlas.en-us.platform_events.meta/platform_events/platform_events_filter_section.htm) in the Platform Events Developer Guide and [Filter Your Stream of Change Events with Channels](https://developer.salesforce.com/docs/atlas.en-us.platform_events.meta/platform_events/cdc_filter_section.htm) in the Change Data Capture Developer Guide.

### selectedEntity

- **Type:** string
- **Required:** Yes
- **Description:** Required. The change event name of an entity selected for Change Data Capture notifications. For example, for the Account standard object, the name is `AccountChangeEvent`, or for a custom object MyObject__c, the name is `MyObject__ChangeEvent`.

## EnrichedField Type

A field selected on PlatformEventChannelMember for Change Data Capture Enrichment. A non-empty enriched field is added to an update or delete change event even when not changed.

### Fields

#### name

- **Type:** string
- **Required:** Yes
- **Description:** The name of a field selected to enrich change events with.

## Declarative Metadata Sample Definition

This PlatformEventChannelMember component represents the selection of the Lead change event as part of the Change Data Capture selections (the standard `ChangeEvents` channel).

```
<?xml version="1.0" encoding="UTF-8"?>
<PlatformEventChannelMember xmlns="http://soap.sforce.com/2006/04/metadata">
    <eventChannel>ChangeEvents</eventChannel>
    <selectedEntity>LeadChangeEvent</selectedEntity>
</PlatformEventChannelMember>
```

**note:** The file name of the example component is `ChangeEvents_LeadChangeEvent.platformEventChannelMember`. The file name, without the extension, corresponds to the component full name (`ChangeEvents_LeadChangeEvent`).

If the channel has more than one selected entity, each entity is represented separately by a PlatformEventChannelMember component. For example, this component is a second member of the standard ChangeEvents channel and represents the Contact change event.

```
<?xml version="1.0" encoding="UTF-8"?>
<PlatformEventChannelMember xmlns="http://soap.sforce.com/2006/04/metadata">
    <eventChannel>ChangeEvents</eventChannel>
    <selectedEntity>ContactChangeEvent</selectedEntity>
</PlatformEventChannelMember>
```

This example is a selected entity on the `SalesEvents__chn` custom channel.

```
<?xml version="1.0" encoding="UTF-8"?>
<PlatformEventChannelMember xmlns="http://soap.sforce.com/2006/04/metadata">
    <eventChannel>SalesEvents__chn</eventChannel>
    <selectedEntity>ContactChangeEvent</selectedEntity>
</PlatformEventChannelMember>
```

This example shows one enriched field, `Phone`, for a selected entity on the `SalesEvents__chn` custom channel. Enriched fields are supported in API version 51.0 and later.

```
<?xml version="1.0" encoding="UTF-8"?>
<PlatformEventChannelMember xmlns="http://soap.sforce.com/2006/04/metadata">
    <enrichedFields>
        <name>Phone</name>
    </enrichedFields>
    <eventChannel>SalesEvents__chn</eventChannel>
    <selectedEntity>ContactChangeEvent</selectedEntity>
</PlatformEventChannelMember>
```

This example shows a filter expression for a ContactChangeEvent selected entity on the `SalesEvents__chn` custom channel.

```
<?xml version="1.0" encoding="UTF-8"?>
<PlatformEventChannelMember xmlns="http://soap.sforce.com/2006/04/metadata">
    <eventChannel>SalesEvents__chn</eventChannel>
    <filterExpression><![CDATA[(Region__c='AMER')]]></filterExpression>
    <selectedEntity>ContactChangeEvent</selectedEntity>
</PlatformEventChannelMember>
```

## Usage

The createMetadata() and deleteMetadata() calls aren’t supported with the PlatformEventChannelMember metadata type.

To delete a channel member from a channel, deploy `destructiveChanges.xml` for this type and specify the full name of the member.

## Underscores in Channel Member Full Names

Two consecutive underscores in full names designate either a component name suffix or a namespace prefix. In all other cases, two consecutive underscores aren’t supported in full names. If your channel member name contains a custom channel name to make it unique, ensure to replace the double underscores in the name with one underscore. For example, the member name would be `SalesEvents_chn_AccountChangeEvent` and not `SalesEvents__chn_AccountChangeEvent`.

## Referencing Channel Members and Channels in Package.xml

This manifest file references the example definitions on the `ChangeEvents` standard channel. It lists each member in the `<members>` field of `PlatformEventChannelMember`. The `<members>` field contains the channel member full name in this format: `ChannelName_EventName`.

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
 <types>
 <members>ChangeEvents_LeadChangeEvent</members>
 <members>ChangeEvents_ContactChangeEvent</members>
 <name>PlatformEventChannelMember</name>
 </types>
 <version>68.0</version>
</Package>
```

This manifest file references members of the `SalesEvents__chn` custom channel.

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
 <types>
 <members>SalesEvents_chn_AccountChangeEvent</members>
 <members>SalesEvents_chn_ContactChangeEvent</members>
 <members>SalesEvents_chn_MyCustomObj_ChangeEvent</members>
 <name>PlatformEventChannelMember</name>
 </types>
 <version>68.0</version>
</Package>
```

To retrieve a custom channel and channel members, you can reference them in the same `package.xml` file, as this example shows.

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
 <types>
 <members>SalesEvents__chn</members>
 <name>PlatformEventChannel</name>
 </types>
 <types>
 <members>SalesEvents_chn_AccountChangeEvent</members>
 <members>SalesEvents_chn_ContactChangeEvent</members>
 <members>SalesEvents_chn_MyCustomObj_ChangeEvent</members>
 <name>PlatformEventChannelMember</name>
 </types>
 <version>68.0</version>
</Package>
```

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

