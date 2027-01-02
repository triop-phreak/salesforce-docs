---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: fc56181129edda26915d4272e64cec14d3b8728753902021b9e80a86cc7f941b
title: Configuring Text Panels in a Custom Dashboard
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/monitoring/dashboard-custom-config-text.md
canonical_url: https://docs.mulesoft.com/monitoring/dashboard-custom-config-text
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 5f05cf143b858c14c2789b6ad5c217c7abc078c204f0aa81c81b7131213caebb
description: Configure HTML and Markdown text panels in MuleSoft Anypoint Monitoring custom dashboards to add descriptive context to your visualizations.
products:
  - Monitoring
latest: true
---
---
product: Monitoring
description: Configure HTML and Markdown text panels in MuleSoft Anypoint Monitoring custom dashboards to add descriptive context to your visualizations.
keywords: MuleSoft, Anypoint Monitoring, custom dashboards, text panel, HTML panel, Markdown panel, dashboard documentation
---

# Configuring Text Panels in a Custom Dashboard

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

[![](https://docs.mulesoft.com/mulesoft/current/en-us/_/img/icons/info.svg)](/monitoring/#billing)

Configure HTML and Markdown text panels in Anypoint Monitoring custom dashboards.

## Before You Begin

Create or navigate to the text panel you plan to configure:

- If your text panel exists, open its configuration view:

  1.  From **Custom Dashboards**, open the custom dashboard that contains your text panel.

      For guidance, see [View a Custom Dashboard](https://docs.mulesoft.com/monitoring/dashboard-custom-config#view).

  2.  Click the text panel’s ![](/mulesoft/current/en-us/monitoring/_images/more-menu-vert-ellipsis.png) (**More menu**), and select
      **Configure**.

- If the text panel doesn’t exist:

  1.  Create the text panel.

      For guidance, see [Add Charts to a Custom Dashboard](https://docs.mulesoft.com/monitoring/dashboard-custom-config#charts_adding).

  2.  Navigate to its configuration view.

## Create a Text Panel

Create a text panel in a custom dashboard by following the guidance in
[Add Charts to a Custom Dashboard](https://docs.mulesoft.com/monitoring/dashboard-custom-config#charts_adding).

## Configure a Text Panel

Configure a panel with HTML or Markdown text in a custom dashboard.

1.  From **Custom Dashboards**, open the custom dashboard that contains your text panel.

    For guidance, see [View a Custom Dashboard](https://docs.mulesoft.com/monitoring/dashboard-custom-config#view).

2.  Click the panel’s ![](/mulesoft/current/en-us/monitoring/_images/more-menu-vert-ellipsis.png) (**More menu**), and select
    **Configure** to open the panel’s **General** configuration tab:

    1.  Provide a title and description.

    2.  Select the **markdown** or **html** mode.

    3.  Provide content in the selected mode.

        For examples and more detailed steps, see:

        - [Add Markdown to a Text Panel](#markdown)

        - [Add HTML to a Text Panel](#html)

3.  Click **Apply Changes**.

4.  Exit the configuration view by clicking the **X** next to the configuration tabs.

## Add Markdown to a Text Panel

This Markdown example shows how your text appears in the UI as you type.

![A text editor that uses Markdown to format text.](/mulesoft/current/en-us/monitoring/_images/text-config.png)

Figure 1. Markdown Example

## Add HTML to a Text Panel

This HTML example creates the heading shown in [Text example](https://docs.mulesoft.com/monitoring/dashboard-custom-config#text_example):

![An HTML example](/mulesoft/current/en-us/monitoring/_images/dashboard-text-config-html.png)
