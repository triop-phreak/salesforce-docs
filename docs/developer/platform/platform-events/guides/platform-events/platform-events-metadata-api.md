---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f32eb7275f727c470c69ea6043159d2c04ab8e8e242e621660bfceaf42feed91
title: Migrate Platform Event Definitions with Metadata API
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/platform-events/guides/platform-events/platform-events-metadata-api.md
canonical_url: https://developer.salesforce.com/docs/platform/platform-events/guide/platform-events-metadata-api.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a8273a4dc05a1491f46dfdb25f74cf149fe0809a2d6f37f416278040b7f16179
products:
  - Salesforce Platform
---

# Migrate Platform Event Definitions with Metadata API

Deploy and retrieve platform event definitions from your sandbox and production org as part of your app’s development life cycle.

The CustomObject metadata type represents a platform event.

Platform event names are appended with `__e`. The file that contains the platform event definition has the suffix .object. Platform events are stored in the objects folder.


## Example

Here is a definition of a platform event with a number field and two text fields.

```xml
<?xml version="1.0" encoding="UTF-8"?>
<CustomObject xmlns="http://soap.sforce.com/2006/04/metadata">
    <deploymentStatus>Deployed</deploymentStatus>
    <eventType>HighVolume</eventType>
    <publishBehavior>PublishAfterCommit</publishBehavior>
    <fields>
        <fullName>Ink_Percentage__c</fullName>
        <externalId>false</externalId>
        <isFilteringDisabled>false</isFilteringDisabled>
        <isNameField>false</isNameField>
        <isSortingDisabled>false</isSortingDisabled>
        <label>Ink Percentage</label>
        <precision>18</precision>
        <required>false</required>
        <scale>2</scale>
        <type>Number</type>
        <unique>false</unique>
    </fields>
    <fields>
        <fullName>Printer_Model__c</fullName>
        <externalId>false</externalId>
        <isFilteringDisabled>false</isFilteringDisabled>
        <isNameField>false</isNameField>
        <isSortingDisabled>false</isSortingDisabled>
        <label>Printer Model</label>
        <length>20</length>
        <required>false</required>
        <type>Text</type>
        <unique>false</unique>
    </fields>
    <fields>
        <fullName>Serial_Number__c</fullName>
        <externalId>false</externalId>
        <isFilteringDisabled>false</isFilteringDisabled>
        <isNameField>false</isNameField>
        <isSortingDisabled>false</isSortingDisabled>
        <label>Serial Number</label>
        <length>20</length>
        <required>false</required>
        <type>Text</type>
        <unique>false</unique>
    </fields>
    <label>Low Ink</label>
    <pluralLabel>Low Ink</pluralLabel>
</CustomObject>
```

The `eventType` field specifies the platform event volume. Only the `HighVolume` value is supported. The `StandardVolume` value is deprecated. If you create a platform event with the `StandardVolume` event type, you get an error.

This package.xml manifest file references the previous event definition. The name of the referenced event is `Low_Ink__e`.

```xml
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>Low_Ink__e</members>
        <name>CustomObject</name>
    </types>
    <version>68.0</version>
</Package>
```

## Retrieve Platform Events

To retrieve all platform events, in addition to custom objects defined in your org, use the wildcard character (`*`) for the `<members>` element, as follows.

```xml
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>*</members>
        <name>CustomObject</name>
    </types>
    <version>68.0</version>
</Package>
```

To retrieve or deploy triggers associated to a platform event, use the ApexTrigger metadata type. For more information about how to use Metadata API and its types, see the [Metadata API Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/).

