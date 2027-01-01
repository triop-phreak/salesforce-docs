---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 73b11faabcd8e1108e808dae5281dca8ef9f4044b396eb0d3b0c089ceb42c763
title: Add and Modify Widgets in Setup
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/headless-experience-layer/headless-experience-layer/guides/hxl-widgets-setup.md
canonical_url: https://developer.salesforce.com/docs/platform/hxl/guide/hxl-widgets-setup.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 76871f2723b9b3a694aeb334f38970fd16e8d6b39c1789c02639855da8307878
products:
  - Salesforce Platform
---
# Add and Modify Widgets in Setup

Manage Headless Experience Layer (HXL) widgets in Setup. Review the widgets in your org, create a widget in HXL Widget Builder, edit or delete a widget, and confirm that your UiWidgetBundle metadata deployed successfully.

From Setup, in the Quick Find box, enter `Widgets` and select **Widgets**.

![The Widgets page shows a list of widgets in your org.](https://developer.salesforce.com/docs/media/setup-page.png '{"class": "image-framed"}')

- Click a widget name to open it in HXL Widget Builder.
- To create a widget, click **New Widget**. **New Widget** appears on the page after you turn on [HXL Widget Builder (beta)](https://developer.salesforce.com/docs/platform/hxl/guide/prerequisites.md#turn-on-hxl-widget-builder-beta).
- To confirm that the UiWidgetBundle metadata deployed successfully, check the list on the **Widgets** page.

**note:** If a widget is referenced by one or more custom Lightning types, you can’t delete it. Remove the references, and then delete the widget.
