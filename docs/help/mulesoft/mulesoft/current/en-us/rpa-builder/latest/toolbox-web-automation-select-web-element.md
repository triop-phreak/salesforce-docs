---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 8a69e2a0980fbfbac01ffa596fc1f616ba3c1134b666d891a17ec0f9a6e1725a
title: Select Web Element
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/rpa-builder/latest/toolbox-web-automation-select-web-element.md
canonical_url: https://docs.mulesoft.com/rpa-builder/latest/toolbox-web-automation-select-web-element
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 9d59484b8736061731cb97fcd3d08009268517fd8398483fb77fa4d162f84ee7
description: MuleSoft Documentation Site
products:
  - RPA Builder
release: "6.7"
latest: true
---
---
product: RPA Builder
version: 6.7
is-latest-version: true
---

# Select Web Element

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Use this _Web Automation_ object to select an option from a list box or a drop-down box.

## Properties

- **Select Index**

  The index of the option to be selected. Only applicable if _Selection Method_ is _Index_.

- **Select Text**

  The text of the option to be selected. Only applicable if _Selection Method_ is _Text_.

- **Select Value**

  The value of the option to be selected. Only applicable if _Selection Method_ is _Value_.

- **Selection Method**

  Decide which method should be used to identify the option which should be selected from the list
  or drop-down box. This can either be _Index_, _Text_, or _Value_.

## Inbound Variables

- **Element XPath**

- **Window Title**

- **Value**

- **Index**

- **Text**

## Outbound Variables

The action step _Select Web Element_ possesses no outbound variables.

## Wizard

Use _Select Web Element_ to select an element inside a list or drop-down menu in a website or web
application.

If the element you want to select has an underlying hyperlink, use _Click Element_ instead.

When you use the _Browser Wizard_ to select the drop-down menu that contains the element to use, all
current options display in the **Available Options** field. After selecting an option, you can
choose the method to identify it:

- **Value**: The standard selection. On an average website, this is usually the value that changes
  the least.

- **Text**: The text that shows in the picklist. Product names or similar values are easy to select
  in text form.

- **Index**: The index might be imprecise, particularly on dynamic websites. Use **Index** only if
  the selected element is of secondary importance.

  When using Internet Explorer, selecting an option by index takes longer than with other browsers.

You can use Pin variables to specify the value for the selection method.
