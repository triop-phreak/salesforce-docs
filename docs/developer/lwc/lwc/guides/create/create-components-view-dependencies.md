---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f2e9d89f363c66b1e966cdcfd500f5d31d1c3e142e920ec7a419d331b8d7e637
title: View Component Dependencies
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/create/create-components-view-dependencies.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/create-components-view-dependencies.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c04b592d7108e2e06045086e977e620daa06b7cf9dc1615b7ab75dc475c02644
products:
  - Salesforce Platform
---
# View Component Dependencies

Use the dependencies tree viewer to see which custom components and Apex classes that a component uses. You can quickly see the structure of a component and navigate to the source for its dependencies.

From Setup, in the Quick Find box, enter `Lightning Components`, and then select **Lightning Components**.

- To see the dependencies for a Lightning web component on the detail page, expand the Lightning web component row by clicking the chevron icon next to its name.
- To see the details for one of the dependencies, click a link in the Name column.

![View component dependency tree](https://developer.salesforce.com/media/view_dependencies.png)

The dependency tree shows up to three levels of dependencies for a component. For example, you can see a component and its nested child, grandchild, and great-grandchild components. To view deeper dependencies, click a link in the Name column for one of the nested components.

**See Also**

- [Compose Components](https://developer.salesforce.com/docs/platform/lwc/guide/create-components-compose.md)
