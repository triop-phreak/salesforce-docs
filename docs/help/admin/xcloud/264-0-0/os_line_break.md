---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8ceaf224a73173b026e0d30c6f624ceefcb7cbde23cb6de16352240a338b6e7f
title: Line Break (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_line_break.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_line_break.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 834f7fc7ca0edaae8dcb4cddf3982a2727e444fdbb2881da6a3e7ef6e6dea471
description: For the managed package runtime, the Line Break element creates a line break in the Omniscript wherever it exists. Elements placed after a line break start on the next line regardless of another element's width. Place the Line break element directly above the element that should begin on a new line.
products:
  - Omnistudio
release: "264"
---
# Line Break (Managed Package)

For the managed package runtime, the Line Break element creates a line break in the Omniscript wherever it exists. Elements placed after a line break start on the next line regardless of another element's width. Place the Line break element directly above the element that should begin on a new line.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

1. Drag the element into the Omniscript canvas.
2. When editing the Line Break's [element properties](https://help.salesforce.com/s/articleView?id=xcloud.os_common_omniscript_element_properties_definitions.htm&release=264.0.0&type=5 "For the managed package runtime, each element also includes an extensible Property set that's specific to the type of element. Use the Properties pane on the Designer to edit these properties. Some common element properties aren’t available in certain elements."), you can add additional padding below the line break by entering a value in **Additional Padding (px)**.

The Line Break ensures that a line separates the elements surrounding the Line Break element. For example, this image displays a Line Break element that separates a person's First and Last Name from their phone and email in the UI.

![Line break example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/line_break_lwc_os_designer.png)