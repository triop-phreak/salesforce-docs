---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 00e7d094cdcb697a32047d17b515016f5f62052ecdb52cb4e718f316d8bf287b
title: Build Widgets with HXL Widget Builder (Beta)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/headless-experience-layer/headless-experience-layer/guides/hxl-builder.md
canonical_url: https://developer.salesforce.com/docs/platform/hxl/guide/hxl-builder.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 49d16a893d01b250fc26ae59de5d37b0691b1614a920815d0a8890bfe5b2a989
products:
  - Salesforce Platform
---
# Build Widgets with HXL Widget Builder (Beta)

Headless Experience Layer (HXL) Widget Builder is a visual workspace for creating widgets that supported channels can render. Start from a template, use AI assistance, or add components yourself. After you design the widget, connect it to a custom Lightning type so a channel can render it.

**note:** Headless Experience Layer Widget Builder is a pilot or beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/customer-agreements/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/?_ga=2.247987783.1372150065.1709219475-629000709.1639001992). Use of this pilot or beta service is at the Customer's sole discretion.

## Build a Widget

Follow these steps to build a widget and make it available to a channel.

1. Create the widget manually, with Agentforce, or from a template. See [Create and Design an HXL Widget](https://developer.salesforce.com/docs/platform/hxl/guide/hxl-builder-create.md), [Create an HXL Widget with AI Assistance](https://developer.salesforce.com/docs/platform/hxl/guide/hxl-builder-create-ai.md), or [Create an HXL Widget from a Template](https://developer.salesforce.com/docs/platform/hxl/guide/hxl-builder-create-temp.md).
2. Map the data. See [Map Data to an HXL Widget](https://developer.salesforce.com/docs/platform/hxl/guide/hxl-builder-map.md).
3. Preview the widget. See [Preview an HXL Widget](https://developer.salesforce.com/docs/platform/hxl/guide/hxl-builder-preview.md).
4. Save and activate the widget. See [Save and Activate HXL Widgets](https://developer.salesforce.com/docs/platform/hxl/guide/hxl-builder-save.md).

These resources help you build a widget, connect it to a custom Lightning type, and set it up for a channel.

| I want to...                                                                                                               | Recommended Content                                                                                                                         |
| -------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------- |
| **Understand attribute mapping and data binding**<br><br>Learn why you map fields and bind component properties.           | [Understand How a Widget Connects to a Custom Lightning Type](https://developer.salesforce.com/docs/platform/hxl/guide/hxl-builder.md#understand-how-a-widget-connects-to-a-custom-lightning-type) |
| **Understand autosave, save, and activate**<br><br>Learn what each action does and when the widget is ready for a channel. | [Understand Autosave, Save, and Activate](https://developer.salesforce.com/docs/platform/hxl/guide/hxl-builder.md#understand-autosave-save-and-activate)                                           |
| **Build from an empty canvas**<br><br>Add and configure components yourself.                                               | [Create and Design an HXL Widget](https://developer.salesforce.com/docs/platform/hxl/guide/hxl-builder-create.md)                                                                                  |
| **Use AI assistance**<br><br>Describe the widget and have Agentforce generate it.                                          | [Create an HXL Widget with AI Assistance](https://developer.salesforce.com/docs/platform/hxl/guide/hxl-builder-create-ai.md)                                                                       | ) |
| **Start from a template**<br><br>Customize a predefined layout.                                                            | [Create an HXL Widget from a Template](https://developer.salesforce.com/docs/platform/hxl/guide/hxl-builder-create-temp.md)                                                                        |
| **Connect data**<br><br>Select a custom Lightning type, map fields, and bind component properties to widget attributes.    | [Map Data to an HXL Widget](https://developer.salesforce.com/docs/platform/hxl/guide/hxl-builder-map.md)                                                                                           |
| **Preview the widget** <br><br>Check the widget for the selected channel and screen sizes.                                 | [Preview an HXL Widget](https://developer.salesforce.com/docs/platform/hxl/guide/hxl-builder-preview.md)                                                                                           |
| **Save and activate**<br><br>Save the widget to the org and connect it to a custom Lightning type.                         | [Save and Activate HXL Widgets](https://developer.salesforce.com/docs/platform/hxl/guide/hxl-builder-save.md)                                                                                      |

## Explore HXL Widget Builder

HXL Widget Builder includes tools for creating HXL widgets.

![The widget builder in Design mode shows the Agentforce assistant on the left, an empty canvas in the center, and the Library on the right.](https://developer.salesforce.com/docs/media/builder-images/widget-builder.png '{"class": "image-framed"}')

- Agentforce Assistance (1): Ask Agentforce questions or direct it to create and customize your widget.
- Design (2): Add, arrange, duplicate, delete, and configure components on the canvas.
- Preview (3): Preview the widget for supported channels, locales, and screen sizes. You can also review and edit sample data.
- Device Controls (4): Switch among desktop, tablet, and mobile sizes to review the widget’s responsive layout.
- Canvas (5): Assemble the widget and review changes as you design it.
- Library (6): Browse templates, saved widgets, and available components.
- Properties (7): Configure the selected widget or component.
- Save (8): Save the widget to the org. Saving doesn’t connect the widget to a custom Lightning type.
- Activate (9): Connect the saved widget to the selected custom Lightning type.
- Auto-Save Status (10): Check whether Widget Builder saved your latest changes automatically.
- Undo and Redo (11): Move backward or forward through recent supported changes.
- My Brands (12): Brand your widgets by applying a consistent theme. See [Widget Themes and Brands](https://developer.salesforce.com/docs/platform/hxl/guide/build-rich-ui/hxl-widget-themes-brands.md).

Widget Builder automatically saves your changes while you work.

## Understand How a Widget Connects to a Custom Lightning Type

To show dynamic data in a widget, connect the widget to a custom Lightning type. The custom Lightning type defines the structure of the data that an Agentforce action or MCP tool returns, and the channel uses it to render the widget. Mapping connects that data to the widget attributes. Without the mapping, the widget can show only static content. Without the connection, the channel shows its default response instead of the widget.

A Lightning type field is a property in the custom Lightning type schema. For an Apex-based custom Lightning type, the properties come from `@AuraEnabled` Apex class variables. For an object-based custom Lightning type, the properties are defined in the properties block of `schema.json`. A property can be a standard Lightning type, such as text, number, or date, or a nested object with its own properties, such as an Apex class. For example, a Case type can include Case Number, Subject, and Priority. These properties appear in the **Lightning Type Field** column when you open **Edit Data Mapping** in Widget Builder. See [Map Data to an HXL Widget](https://developer.salesforce.com/docs/platform/hxl/guide/hxl-builder-map.md).

**Attribute mapping** connects a Lightning type field to a widget attribute. A widget attribute is a named value the widget can use. You need at least one field mapping to activate the widget.

**Data binding** connects a widget attribute to a component property. Binding is how a component shows dynamic values. Without a binding, the component keeps its static content.

For example, map a Lightning type’s Case Number field to a `caseNumber` attribute. Bind that attribute to a Text component. After you activate the widget and the channel uses that custom Lightning type, the widget shows the case number.

Widget Builder supports one custom Lightning type per widget. You can’t bind a widget to more than one custom Lightning type. Agentforce and MCP channels require different custom Lightning types, so create a separate widget for each channel.

## Understand Autosave, Save, and Activate

Autosave keeps a browser draft. Save adds the widget to your org. Activate connects it to a custom Lightning type.

**Autosave** stores the draft in your browser, not in your org. Other users in the org can’t see it. The draft appears only in Widget Builder, with a **Draft** badge. The draft is deleted when you save the widget, refresh the page, or clear your browser data. To delete a draft yourself, delete it in Widget Builder.

**Save** creates the widget in your org. The widget appears on the Widgets page in Setup. Saving doesn’t connect a custom Lightning type.

**Activate** connects the saved widget to the selected custom Lightning type. You need at least one field mapping. After activation, you can’t change the custom Lightning type or the field mappings, and that custom Lightning type isn’t available for another widget.

When you activate the widget, Widget Builder updates the custom Lightning type’s `renderer.json` so that the custom Lightning type renders this widget. Widget Builder also writes the field mappings into that file. You can still change the widget’s UI after activation.

After you activate the widget, complete the Agentforce or MCP channel setup so the channel uses the custom Lightning type. Widget Builder doesn’t configure those channels. See [Save and Activate HXL Widgets](https://developer.salesforce.com/docs/platform/hxl/guide/hxl-builder-save.md).

## Considerations and Limitations for HXL Widget Builder

Review the considerations and limitations for HXL Widget Builder.

**Considerations**

- After you activate a widget, you can’t change the custom Lightning type or the field mappings. You can still change the widget’s UI, such as adding, removing, or rearranging components.
- If a widget was mapped to more than one custom Lightning type outside Widget Builder, you can still open it. It opens with the first custom Lightning type only.
- You can’t add object-type properties to the widget schema in Widget Builder. If a widget created outside already has them, you can open and edit that widget.

**Limitations**

- Widget Builder supports one custom Lightning type per widget. You can’t create mappings to more than one custom Lightning type.
- Widgets that contain list-type properties, iterators, or a Table component open in read-only view. You can preview them, but you can’t edit them.
- You can’t add conditionals, iterators, or a Table component while authoring a widget.

## See Also

- [Build Rich UI Experiences with HXL Widgets](https://developer.salesforce.com/docs/platform/hxl/guide/build-rich-ui/hxl-rich-ui.md)
- [schema.json for Apex-Based Custom Lightning Types](https://developer.salesforce.com/docs/platform/lightning-types/guide/lightning-types-apex.html#schemajson-for-apex-based-custom-lightning-types)
- [schema.json for Object-Based Custom Lightning Types](https://developer.salesforce.com/docs/platform/lightning-types/guide/lightning-types-object.html#schemajson-for-object-based-custom-lightning-types)
- [Use HXL Widgets with Agents That Support MCP](https://developer.salesforce.com/docs/platform/hxl/guide/build-rich-ui/hxl-mcp-channels.md)
- [Use HXL Widgets as Agentforce Action Output](https://developer.salesforce.com/docs/platform/hxl/guide/build-rich-ui/agentforce-action-output.md)
- [Connect Your Widget to a Custom Lightning Type](https://developer.salesforce.com/docs/platform/hxl/guide/build-rich-ui/hxl-rich-ui.md#connect-your-widget-to-a-custom-lightning-type)
