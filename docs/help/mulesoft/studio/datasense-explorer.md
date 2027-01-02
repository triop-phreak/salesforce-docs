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

![The DataSense Explorer icon highlighted in the Studio menu](_images/datasense-logo.png)

The DataSense Explorer allows you to navigate the Mule Event and the Mule Message. It takes the
known output fields of flow elements and the DataSense metadata of compatible connectors into
account to predict the Mule Event contents at any given point in the flow. You can easily find what
information is available where, even the variables that are implicitly created by certain flow
elements which you might not be aware of.

![An input box with a text field, dropdown menu, and a list of variables](_images/datasense-explorer2-1.png)

## See Also

- [DataSense](datasense-concept)
