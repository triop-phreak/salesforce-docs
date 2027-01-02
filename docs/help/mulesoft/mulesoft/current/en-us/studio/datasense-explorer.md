---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: a88f93f7dd3364cb3827e6cdfc325a33dd52d1bc726b579dc650c3d8236e9201
title: Preview Message Data Structure at Design Time with DataSense Explorer
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/studio/datasense-explorer.md
canonical_url: https://docs.mulesoft.com/studio/datasense-explorer
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 5ecbbd37ecd09425a3657b9a52b1bbcf9eafe8fec447b9bd332eb4146840bea2
description: MuleSoft Documentation Site
products:
  - Studio
latest: true
---
---
product: Studio
keywords: anypoint studio, datasense, metadata, meta data, query metadata, dsql, data sense query language
---

# Preview Message Data Structure at Design Time with DataSense Explorer

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

The DataSense Explorer is a feature in Studio that allows you to preview the Message data structure
at different points of the flow, while still in design time.

Select a specific element in the flow, then click the DataSense Explorer icon and explore the
structure of the data that enters and leaves it.

![The DataSense Explorer icon highlighted in the Studio menu](/mulesoft/current/en-us/studio/_images/datasense-logo.png)

The DataSense Explorer allows you to navigate the Mule Event and the Mule Message. It takes the
known output fields of flow elements and the DataSense metadata of compatible connectors into
account to predict the Mule Event contents at any given point in the flow. You can easily find what
information is available where, even the variables that are implicitly created by certain flow
elements which you might not be aware of.

![An input box with a text field, dropdown menu, and a list of variables](/mulesoft/current/en-us/studio/_images/datasense-explorer2-1.png)

## See Also

- [DataSense](https://docs.mulesoft.com/studio/datasense-concept)
