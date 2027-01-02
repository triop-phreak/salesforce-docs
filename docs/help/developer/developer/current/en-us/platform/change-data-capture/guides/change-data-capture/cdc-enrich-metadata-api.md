---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 99217a9f85f3b3c07a574cf1859e60126076b940d15be2656426088c81f31d14
title: "Example: Add Event Enrichment Fields with Metadata API"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/change-data-capture/guides/change-data-capture/cdc-enrich-metadata-api.md
canonical_url: https://developer.salesforce.com/docs/platform/change-data-capture/guide/cdc-enrich-metadata-api.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8a85c1d5e294f0a7aa829f0f0b4397af7ab59e7361d05910366d7e65c57bd18e
products:
  - Salesforce Platform
---

# Example: Add Event Enrichment Fields with Metadata API

To add event enrichment fields, use the PlatformEventChannelMember metadata type, and specify the fields, the channel, and channel member.

If the channel member you are enriching is part of a custom channel, create the custom channel first, as shown in this example. You can skip this step if using the ChangeEvents standard channel, or if you created the custom channel earlier.

This sample metadata component is for a custom channel.

```xml
<?xml version="1.0" encoding="UTF-8"?>
<PlatformEventChannel xmlns="http://soap.sforce.com/2006/04/metadata">
    <channelType>data</channelType>
    <label>Custom Channel for Sales Events</label>
</PlatformEventChannel>
```

This `package.xml` references the previous definition. The custom channel name is `SalesEvents__chn`.

```xml
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>SalesEvents__chn</members>
        <name>PlatformEventChannel</name>
    </types>
    <version>68.0</version>
</Package>
```

To add enrichment fields, deploy the PlatformEventChannelMember component containing the enriched fields. In this example, the component contains three enriched fields for AccountChangeEvent on the SalesEvents custom channel. Before you create this channel member, create a custom Text(20) field for Account with the label `External Account ID`.

```xml
<?xml version="1.0" encoding="UTF-8"?>
<PlatformEventChannelMember xmlns="http://soap.sforce.com/2006/04/metadata">
    <enrichedFields>
        <name>External_Account_ID__c</name>
    </enrichedFields>
    <enrichedFields>
        <name>Industry</name>
    </enrichedFields>
    <enrichedFields>
        <name>BillingAddress</name>
    </enrichedFields>
    <eventChannel>SalesEvents__chn</eventChannel>
    <selectedEntity>AccountChangeEvent</selectedEntity>
</PlatformEventChannelMember>

```

Use this package.xml manifest file to deploy or retrieve the channel member definition. Only API version 51.0 or later is supported for enriched fields.

```xml
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>SalesEvents_AccountChangeEvent</members>
        <name>PlatformEventChannelMember</name>
    </types>
    <version>68.0</version>
</Package>

```

**note:** If the member is already part of the channel, you can update it with enriched fields by redeploying the PlatformEventChannelMember component with an updated definition.

**See Also**  


-   [*Metadata API Developer Guide*: PlatformEventChannel](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_platformeventchannel.htm)
-   [*Metadata API Developer Guide*: PlatformEventChannelMember](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_platformeventchannelmember.htm)

