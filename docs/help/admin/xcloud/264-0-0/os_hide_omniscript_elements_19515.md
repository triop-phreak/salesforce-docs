---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e2576a8eda321d181a26ba6f5ca3337bd5592ff64cba8913d72f5294d4e3ad59
title: Hide Omniscript Elements
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_hide_omniscript_elements_19515.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_hide_omniscript_elements_19515.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ba8b7cb248a641026050f60978bb81679ebe989ecde24a64c6ad6d7896e827d5
description: Hide elements and child elements using the Hide property available on Omniscript Input Components, Blocks, Steps, Groups, Formulas, and Aggregate elements.
products:
  - Omnistudio
release: "264"
---
# Hide Omniscript Elements

Hide elements and child elements using the Hide property available on Omniscript Input Components, Blocks, Steps, Groups, Formulas, and Aggregate elements.

When you hide an element in an Omniscript, Omnistudio sets the contents of the element to null in the data JSON. Consider this behavior if your Omniscript references the hidden field.

1. From the element properties panel, click **Edit as JSON**.
2. Set the `"hide"` property's value to `"true"`.