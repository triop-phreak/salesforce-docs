---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d740fc6df3beb968e8f337b47eddf6f68b163e3528aa6a2eb4aeecbf9348b5e0
title: Preview an HXL Widget
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/headless-experience-layer/headless-experience-layer/guides/hxl-builder-preview.md
canonical_url: https://developer.salesforce.com/docs/platform/hxl/guide/hxl-builder-preview.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 072f082906213a8d7e8dcef35f4f33992cf6cf331e2189ecd28cf052a8e775d9
products:
  - Salesforce Platform
---
# Preview an HXL Widget

Check the widget for a selected channel and screen size before you activate it.

Before you begin, turn on [HXL Widget Builder](https://developer.salesforce.com/docs/platform/hxl/guide/prerequisites.md#turn-on-hxl-widget-builder-beta).

1. From the **Widgets** page, open the widget in HXL Widget Builder.
2. Select **Preview**.
3. Select the channel.
4. Select a locale, if available.<br><br>The locale option appears only when the widget uses `$Label` expressions or internationalization properties. Your locale is selected by default. Select another locale to preview translated labels and date, time, number, and currency formats. Static text is not translated. If a translation or locale format is not available, the widget uses your locale.
5. Select desktop, tablet, or mobile.
6. Optionally, generate or edit sample data.
7. Review the content, layout, data, and behavior.
8. Return to **Design** to fix any issues.

Available channels depend on the selected custom Lightning type. Preview approximates the selected channel. After you activate the widget and complete channel setup, verify the widget in that channel.

**See Also**

- [Create and Design an HXL Widget](https://developer.salesforce.com/docs/platform/hxl/guide/hxl-builder-create.md)
- [Map Data to an HXL Widget](https://developer.salesforce.com/docs/platform/hxl/guide/hxl-builder-map.md)
- [Save and Activate HXL Widgets](https://developer.salesforce.com/docs/platform/hxl/guide/hxl-builder-save.md)
