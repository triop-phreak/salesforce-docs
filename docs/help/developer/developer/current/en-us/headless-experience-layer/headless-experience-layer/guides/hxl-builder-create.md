---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3f22bfa7d13860c9ea0cfbde9277e06a9c4a74dff1f742858079da90d6401c68
title: Create and Design an HXL Widget
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/headless-experience-layer/headless-experience-layer/guides/hxl-builder-create.md
canonical_url: https://developer.salesforce.com/docs/platform/hxl/guide/hxl-builder-create.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 554a17224e42a02897cea50c4924ad419ec6ca0c0950f730a9d4866686d0ecd7
products:
  - Salesforce Platform
---
# Create and Design an HXL Widget

Create a widget from an empty canvas. Add and arrange components, configure their properties, and create a responsive and accessible layout.

Before you begin, turn on [HXL Widget Builder](https://developer.salesforce.com/docs/platform/hxl/guide/prerequisites.md#turn-on-hxl-widget-builder-beta).

1. From Setup, in the Quick Find box, enter `Widgets`, and then select **Widgets**.
2. Click **New Widget**.<br><br>HXL Widget Builder opens.
3. Open **Properties** ![](https://developer.salesforce.com/docs/media/builder-images/builder-prop.png '{"class": "image-icon-lg"}').
4. Under **Details**, enter a **Widget Name** and, optionally, a **Description**.
5. In the **Library**, drag a component to the canvas.

   **note:** You can start with a Container and add the other components inside it.

6. Add and arrange the components that you need.
7. In **Properties**, configure each component’s content, appearance, and behavior.<br><br>For example, select a Text component on the canvas and view and edit its settings in the Properties panel.

   ![Selected Text component on the canvas and its settings in the Properties panel](https://developer.salesforce.com/docs/media/builder-images/comp-property.png '{"class": "image-framed"}')

You can configure a component when you add it, or add the layout first and then configure the components.

Next, connect a custom Lightning type and map at least one field to activate the widget. See [Map Data to an HXL Widget](https://developer.salesforce.com/docs/platform/hxl/guide/hxl-builder-map.md) and [Save and Activate HXL Widgets](https://developer.salesforce.com/docs/platform/hxl/guide/hxl-builder-save.md).

**See Also**

- [Preview an HXL Widget](https://developer.salesforce.com/docs/platform/hxl/guide/hxl-builder-preview.md)
- [Headless Experience Layer (HXL) Reference.](https://developer.salesforce.com/docs/platform/hxl/references/hxl-reference-about/about-hxl-components.html)
