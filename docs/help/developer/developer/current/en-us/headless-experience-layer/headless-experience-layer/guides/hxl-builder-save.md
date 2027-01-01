---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7609cec50d1c1ea5794fa95df17bf8f01c7578a03ad80e8044ae09c2cc2a3fa4
title: Save and Activate HXL Widgets
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/headless-experience-layer/headless-experience-layer/guides/hxl-builder-save.md
canonical_url: https://developer.salesforce.com/docs/platform/hxl/guide/hxl-builder-save.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f3095dcf6f18cf0cb2613652650da6a64edbf7c7fabf4cc94262360ccb6ad9bc
products:
  - Salesforce Platform
---
# Save and Activate HXL Widgets

Saving adds the widget to your org. Activating connects it to a custom Lightning type so a channel can use it.

Before you begin, turn on [HXL Widget Builder](https://developer.salesforce.com/docs/platform/hxl/guide/prerequisites.md#turn-on-hxl-widget-builder-beta).

1. From the **Widgets** page, open the widget in HXL Widget Builder.
2. Click **Save**.
   The widget appears on the Widgets page in Setup. Saving doesn’t connect the widget to a custom Lightning type.
3. Click **Activate**.
4. If prompted, select a custom Lightning type, or map at least one widget attribute to a Lightning type field. See [Map Data to an HXL Widget](https://developer.salesforce.com/docs/platform/hxl/guide/hxl-builder-map.md).
5. Review the type and mappings.
6. Click **Activate**.

**note:** After you activate the widget, you can’t change the custom Lightning type or the field mappings. You can’t assign that custom Lightning type to another widget. You can still change the widget’s UI, such as adding, removing, or rearranging components.

To use the widget in a channel, complete the setup for that channel. See [Use HXL Widgets with Agents That Support MCP](https://developer.salesforce.com/docs/platform/hxl/guide/build-rich-ui/hxl-mcp-channels.md) and [Use HXL Widgets as Agentforce Action Output](https://developer.salesforce.com/docs/platform/hxl/guide/build-rich-ui/agentforce-action-output.md).

**See Also**

- [Create and Design an HXL Widget](https://developer.salesforce.com/docs/platform/hxl/guide/hxl-builder-create.md)
- [Preview an HXL Widget](https://developer.salesforce.com/docs/platform/hxl/guide/hxl-builder-preview.md)
- [Connect Your Widget to a Custom Lightning Type](https://developer.salesforce.com/docs/platform/hxl/guide/build-rich-ui/hxl-rich-ui.md#connect-your-widget-to-a-custom-lightning-type)
