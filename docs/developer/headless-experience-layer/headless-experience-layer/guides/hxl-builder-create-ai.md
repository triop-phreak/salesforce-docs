---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c8a339e3571937ea6a2c2a49af48e044624a9d8cb09c7c7b94efeb88509823a9
title: Create an HXL Widget with AI Assistance
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/headless-experience-layer/headless-experience-layer/guides/hxl-builder-create-ai.md
canonical_url: https://developer.salesforce.com/docs/platform/hxl/guide/hxl-builder-create-ai.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8800b4b9544079505fd795aeb9803b0c3e2c8af8bd320c0f13f345ac99783b42
products:
  - Salesforce Platform
---
# Create an HXL Widget with AI Assistance

The assistant creates or updates a widget from a natural-language description. You can start from an empty canvas or change a widget that you already designed.

Before you begin, turn on [HXL Widget Builder](https://developer.salesforce.com/docs/platform/hxl/guide/prerequisites.md#turn-on-hxl-widget-builder-beta).

1. From Setup, in the Quick Find box, enter `Widgets`, and then select **Widgets**.
2. Click **New Widget**.<br><br>HXL Widget Builder opens.
3. Open **Properties** ![](https://developer.salesforce.com/docs/media/builder-images/builder-prop.png '{"class": "image-icon-lg"}').
4. Under **Details**, enter a **Widget Name** and, optionally, a **Description**.
5. Click **Agentforce** ![](https://developer.salesforce.com/docs/media/builder-images/builder-agentforce.png '{"class": "image-icon-lg"}').
6. In the Agentforce panel, describe the widget, and then click ![](https://developer.salesforce.com/docs/media/builder-images/builder-ai.png '{"class": "image-icon-md"}'). For example, enter:
   `Create a widget for field technicians that shows the service appointment, customer address, priority, and current status. Add a button to open the appointment record.`<br><br>Agentforce can take a few moments to generate the widget. Review the result in the Agentforce panel. You can ask Agentforce to change it before you add it to the canvas.
7. Click **Add to Canvas**.
8. Review the widget on the canvas.

   ![Agentforce panel with a request to create a widget for case details and the generated Case Details widget on the canvas](https://developer.salesforce.com/docs/media/builder-images/ai-widget.png '{"class": "image-framed"}')

In the Agentforce panel, ask Agentforce to refine the widget or edit the components on the canvas:

- Modify the widget
- Undo or redo a change
- Save the widget
- Clear the canvas

Generative AI can produce inaccurate responses. Review responses carefully.

Next, connect a custom Lightning type and map at least one field to activate the widget. See [Map Data to an HXL Widget](https://developer.salesforce.com/docs/platform/hxl/guide/hxl-builder-map.md) and [Save and Activate HXL Widgets](https://developer.salesforce.com/docs/platform/hxl/guide/hxl-builder-save.md).

**See Also**

- [Create and Design an HXL Widget](https://developer.salesforce.com/docs/platform/hxl/guide/hxl-builder-create.md)
- [Preview an HXL Widget](https://developer.salesforce.com/docs/platform/hxl/guide/hxl-builder-preview.md)
