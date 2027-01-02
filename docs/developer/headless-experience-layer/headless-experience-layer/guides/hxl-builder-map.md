---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9bca3f9dd689a50a983ed8d9b74682c4c2794a7251cd1a5004291838e81a26fb
title: Map Data to an HXL Widget
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/headless-experience-layer/headless-experience-layer/guides/hxl-builder-map.md
canonical_url: https://developer.salesforce.com/docs/platform/hxl/guide/hxl-builder-map.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2ec2ea191e283ceaf40047ed5dcdbdaaf5f5ff30ed44a443a8f98ba60cd7f683
products:
  - Salesforce Platform
---
# Map Data to an HXL Widget

A custom Lightning type supplies the widget’s data. Select a custom Lightning type, map its fields to widget attributes, and then bind component properties to those attributes. See [Understand How a Widget Connects to a Custom Lightning Type](https://developer.salesforce.com/docs/platform/hxl/guide/hxl-builder.md#understand-how-a-widget-connects-to-a-custom-lightning-type).

Select one custom Lightning type per widget. To use a widget with both Agentforce and MCP app channels, create a separate widget for each channel. Map at least one widget attribute to a Lightning type field. You need that mapping to activate the widget.

Before you begin, turn on [HXL Widget Builder](https://developer.salesforce.com/docs/platform/hxl/guide/prerequisites.md#turn-on-hxl-widget-builder-beta).

## Select a Custom Lightning Type

The custom Lightning type defines the Agentforce action output or MCP tool output and shows which channels can use the widget.

1. From the **Widgets** page, open the widget in HXL Widget Builder.
2. Open **Properties** ![](https://developer.salesforce.com/docs/media/builder-images/builder-prop.png '{"class": "image-icon-lg"}').
3. Under **Data Source**, for **Custom Lightning Type**, select a custom Lightning type.
4. Review the channels shown for that custom Lightning type.

If the custom Lightning type that you need isn’t in the list, click **Create Custom Lightning Type**. On the Lightning Types page, create the custom Lightning type for your channel.

- **Agentforce**: an Apex-based custom Lightning type
- **MCP**: an object-based custom Lightning type

Save the custom Lightning type, return to Widget Builder, and refresh the page. See [Create a Custom Lightning Type](https://help.salesforce.com/s/articleView?id=platform.lt_intro.htm&type=5).

**See Also**

- [Add and Modify Lightning Types in Setup](https://developer.salesforce.com/docs/platform/hxl/guide/hxl-widgets-setup.md)

## Map Widget Attributes to Lightning Type Fields

Mapping connects custom Lightning type fields to widget attributes. You need at least one mapping to activate your widget. Widget Builder maps matching fields when you select the custom Lightning type.

1. In **Properties**, under **Data Source**, open the **Custom Lightning Type** list.
2. Click **Edit Data Mapping**.
3. Review the **Widget Attribute** and **Lightning Type Field** columns.

   ![Edit Data Mapping dialog for Case Information with widget attributes mapped to Lightning type fields](https://developer.salesforce.com/docs/media/builder-images/mapping.png '{"class": "image-md image-framed"}')

4. Keep or change the mappings.
5. To add an attribute, click **Add Widget Attribute**.
6. To remove mappings, click **Clear Field Mappings**.
7. Click **Save**.

If attributes aren’t mapped, or you change the custom Lightning type, click **Suggest Mappings**. Review the suggestions and change any that you don’t want.

## Bind Data to Components

Binding adds an attribute value to a component. Without it, the component stays static.

1. Select a component on the canvas.
2. Click **Bind Data**.
3. Select the widget attribute that provides the component property’s value.
4. Review the component on the canvas.

When you’re ready to save and activate the widget, see [Save and Activate HXL Widgets](https://developer.salesforce.com/docs/platform/hxl/guide/hxl-builder-save.md).

You can also open the data source from **Bind Data** on a component. Either way, select a custom Lightning type, then map the fields and bind component properties.

**See Also**

- [Get Started with Lightning Types](https://developer.salesforce.com/docs/platform/lightning-types/guide/lightning-types.html)
- [Salesforce Help: Create a Custom Lightning Type](https://help.salesforce.com/s/articleView?id=platform.lt_intro.htm&type=5)
