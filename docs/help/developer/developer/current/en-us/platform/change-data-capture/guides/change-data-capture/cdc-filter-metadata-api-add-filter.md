---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f8d4dd9bc71dd0a88f6f58266c5dd7f42d5f41c404eae73a78d26c510bac8279
title: Add a Filter with Metadata API
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/change-data-capture/guides/change-data-capture/cdc-filter-metadata-api-add-filter.md
canonical_url: https://developer.salesforce.com/docs/platform/change-data-capture/guide/cdc-filter-metadata-api-add-filter.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1b9356065d95a72d43e19c37bfe38c02804d3d327d15aeb145636a310a470f06
products:
  - Salesforce Platform
---

# Add a Filter with Metadata API

We recommend using Metadata API as part of the application lifecycle management process to develop, test, deploy, and release your apps to production. If you want to create the channel and filter expression, we recommend that you use Tooling API with REST.

|User Permissions Needed| |
|-----------------------|--|
|To deploy and retrieve metadata types:|Customize Application|
|To update metadata types:|Modify Metadata Through Metadata API Functions|
|To use Metadata API:|API Enabled|

Create a channel and channel member in Metadata API using API version 56.0 or later.

To create a channel and channel member with Metadata API, you can use tools such as Visual Studio Code with the Salesforce Extension pack or Salesforce CLI. For more information, see [Metadata API Developer Tools](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_developer_tools.htm) and [Quick Start: Metadata API](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_quickstart_retrieve.htm) in the *Metadata API Developer Guide*.

The steps are based on a custom channel. We recommend using a custom channel instead of the standard channel so that the filtered stream is isolated from the standard event stream and subscribers expect the stream to be filtered. You can alternatively use the ChangeEvents standard channel. If you do so, you can skip the custom channel definition, and for the PlatformEventChannelMember definition, adjust the file name and use this `eventChannel` value: `<eventChannel>ChangeEvents</eventChannel>`.

This sample custom channel definition is for the `FilteredChannel__chn` channel. The file name is FilteredChannel__chn.platformEventChannel.

```nolang
<?xml version="1.0" encoding="UTF-8"?>
<PlatformEventChannel xmlns="http://soap.sforce.com/2006/04/metadata">
    <channelType>data</channelType>
    <label>My Custom Filtered Channel</label>
</PlatformEventChannel>

```

Next, add a channel member. This channel member specifies the enriched fields of Industry and NumberOfEmployees, the filter expression, and the selected entity of AccountChangeEvent. The file name is `FilteredChannel_chn_AccountChangeEvent.platformEventChannelMember`.

```nolang
<?xml version="1.0" encoding="UTF-8"?>
<PlatformEventChannelMember xmlns="http://soap.sforce.com/2006/04/metadata">
       <eventChannel>FilteredChannel__chn</eventChannel>
    <filterExpression><![CDATA[Industry='Agriculture' AND NumberOfEmployees>1000]]></filterExpression>
    <selectedEntity>AccountChangeEvent</selectedEntity>
</PlatformEventChannelMember>

```

**note:** If the filter expression contains the `<` and `&` special characters, they aren’t allowed in XML data in their literal form. Escape those characters as `&lt;` and `&amp;`, or enclose the entire filter expression value within the `<![CDATA[...]]>` section. Although no special characters are present in the previous example, `<![CDATA[...]]>` is included for convenience. For more information, see [CData sections](https://www.w3.org/TR/xml/#sec-cdata-sect) in the Extensible Markup Language (XML) specification.

If your Salesforce org has a namespace, prepend the namespace prefix to each field used in `filterExpression` and the `selectedEntity` value in the PlatformEventChannelMember request body. For example, if the namespace is `ns`, the request body in this example becomes:

```nolang
<?xml version="1.0" encoding="UTF-8"?>
<PlatformEventChannelMember xmlns="http://soap.sforce.com/2006/04/metadata">
       <eventChannel>FilteredChannel__chn</eventChannel>
    <filterExpression><![CDATA[ns__Industry='Agriculture' AND ns__NumberOfEmployees>1000]]></filterExpression>
    <selectedEntity>AccountChangeEvent</selectedEntity>
</PlatformEventChannelMember>

```

This `package.xml` file references the channel and channel member.

```nolang
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>FilteredChannel__chn</members>
        <name>PlatformEventChannel</name>
    </types>
    <types>        
        <members>FilteredChannel_chn_AccountChangeEvent</members>
        <name>PlatformEventChannelMember</name>
    </types>
    <version>68.0</version>
</Package>

```

To update a filter expression, redeploy the package with an updated value for the `filterExpression` field in the PlatformEventChannelMember component. You can update only the filter expression and enriched fields of a channel member. All other fields aren’t updateable.

You can add another filter on another change event by adding a channel member to the same channel. For example, to filter lead change events, add a second channel member for the `FilteredChannel__chn` channel. In this member, specify `selectedEntity` as LeadChangeEvent, and specify the filter expression and enriched fields. This PlatformEventChannelMember definition is an example component with a file name of `FilteredChannel_chn_LeadChangeEvent.platformEventChannelMember`.

```nolang
<?xml version="1.0" encoding="UTF-8"?>
<PlatformEventChannelMember xmlns="http://soap.sforce.com/2006/04/metadata">
    <eventChannel>FilteredChannel__chn</eventChannel>
    <filterExpression><![CDATA[AnnualRevenue>1000000]]></filterExpression>
    <selectedEntity>LeadChangeEvent</selectedEntity>
</PlatformEventChannelMember>

```

This `package.xml` file references both channel members.

```nolang
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>FilteredChannel__chn</members>
        <name>PlatformEventChannel</name>
    </types>
    <types>        
        <members>FilteredChannel_chn_AccountChangeEvent</members>
        <members>FilteredChannel_chn_LeadChangeEvent</members>
        <name>PlatformEventChannelMember</name>
    </types>
    <version>68.0</version>
</Package>
```

**See Also**  


-   [*Metadata API Developer Guide*: PlatformEventChannel](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_platformeventchannel.htm)
-   [*Metadata API Developer Guide*: PlatformEventChannelMember](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_platformeventchannelmember.htm)

