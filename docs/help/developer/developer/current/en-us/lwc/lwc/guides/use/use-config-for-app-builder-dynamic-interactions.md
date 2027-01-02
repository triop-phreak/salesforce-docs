---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9e909bb84b188d91a55b9d3b20c4b55fd259c2293da8483227ef156e292ee3b2
title: Configure a Component for Dynamic Interactions in the Lightning App Builder
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/use/use-config-for-app-builder-dynamic-interactions.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/use-config-for-app-builder-dynamic-interactions.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ec9fa3d6c4e8872a8dc4bb731b24e4076cb10ea287bd25b29f47a50dc2b046c9
products:
  - Salesforce Platform
---
# Configure a Component for Dynamic Interactions in the Lightning App Builder

It takes both admins and developers to make Dynamic Interactions work, but the keystone is a custom source component that defines the properties of the event to be triggered. Add event metadata and properties to your source component to expose the event to the Lightning App Builder, where an admin can then configure the targets and interactions for the event.

Only Lightning web components can be source components, but any component (Aura or LWC) can be a target. To expose an event from a source component, you fire a standard JavaScript CustomEvent in its `.js` file. To make the event discoverable, use Dynamic Interactions-specific metadata in the component `js-meta.xml` file, similar to how properties for builders are exposed.

**note:** For an overview of Dynamic Interactions, see [_Salesforce Help_](https://help.salesforce.com/articleView?id=platform.dynamic_interactions_overview.htm).

## Use Dynamic Interactions to Expose an Event

Dynamic Interactions uses two `targetConfig` subtags that you can put in your source component bundle’s [`componentName.js-meta.xml` file](https://developer.salesforce.com/docs/platform/lwc/reference/reference-configuration-tags.md) to expose an event.

- `event`
- `schema`

**note:** These subtags are only available for a `targetConfig` with the target `lightning__AppPage`.

Here’s a sample `js-meta.xml` configuration file for an Account List source component. It includes an `itemselected` event, and its schema includes `apiName` and `recordId` as defined in the `.js` file.

```xml
<?xml version="1.0" encoding="UTF-8"?>
<LightningComponentBundle xmlns="http://soap.sforce.com/2006/04/metadata">
  <apiVersion>52.0</apiVersion>
  <isExposed>true</isExposed>
  <masterLabel>Account List</masterLabel>
  <targets>
    <target>lightning__AppPage</target>
  </targets>
  <targetConfigs>
    <targetConfig targets="lightning__AppPage">
      <property name="apiName" type="String"/>
      <property name="listViewApiName" type="String"/>
      <event name="itemselected" label="Item Selected" description="This event fires when an item is selected.">
        <schema>
          {
            "type": "object",
            "properties": {
              "recordId": {
                "type": "string",
                "title": "Record ID"
                "description": "Enter an 18-digit record ID."
          },
              "apiName": {
                "type": "string"
              }
            }
          }
        </schema>
      </event>
    </targetConfig>
  </targetConfigs>
  <description>meta xml description</description>
</LightningComponentBundle>

```

## Considerations for the `.js-meta.xml` File

- Dynamic Interactions uses only `type` and `properties` from the schema. All other items in the schema are ignored.
- The only supported property attributes are `type`, `title`, and `description`.
- In the event schema, the only valid property types supported are String, Integer, and Boolean.
- The `event` tag metadata isn’t validated against the `.js` file.

**See Also**

- [XML Configuration File Elements](https://developer.salesforce.com/docs/platform/lwc/reference/reference-configuration-tags.md)
