---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ef95bcbebb93d988fd0c1500beaf5a1f9ed02644551e6bfd653c1659ded393f2
title: Add and Edit Elements in Free-Form
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/flow_build_elements_freeform.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.flow_build_elements_freeform.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5cf021515e40d20f394991d516221258e30c4b78cf66ee8a00eb5556eec049e2
description: Create a flow with a drag-and-drop interface that allows you to place elements anywhere.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Add and Edit Elements in Free-Form

Create a flow with a drag-and-drop interface that allows you to place elements anywhere.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.flow_ref_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions and user interfaces that support Flow Builder. Some Flow Builder features integrate with other Salesforce products that require additional licenses.">View supported editions.</a></td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_note.png)

Note Adding and managing elements in a flow requires the Manage Flow permission. You don't need to be an admin to have Manage Flow. Ask your admin to add it to your profile or permission set.

To add an element in free-form, drag the [element](https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements.htm&release=264.0.0&type=5 "An element represents an action that the flow can run. Examples include reading or writing Salesforce data, displaying information and collecting data from flow users, running business logic, or manipulating data.") that you want to use onto the canvas.

Edit the generated label and description if needed. Flow Builder generates them based on the element's configuration, and the API name populates based on the label.

After creating an element, [connect](https://help.salesforce.com/s/articleView?id=platform.flow_build_logic_route_add.htm&release=264.0.0&type=5 "Identify which elements the flow runs and in what order by connecting the elements on your canvas together. To change the run order, move elements and add or remove connectors.") the element to another element to determine the order in which they’re run. Don’t forget to connect the Start element to another element.

If you want to change an element’s configuration after you created it, double-click the element, make your changes, then click **Done**.

#### See Also

- [Flow Elements](https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements.htm&release=264.0.0&type=5 "An element represents an action that the flow can run. Examples include reading or writing Salesforce data, displaying information and collecting data from flow users, running business logic, or manipulating data.")
- [Move and Connect Elements to Change a Flow Route](https://help.salesforce.com/s/articleView?id=platform.flow_build_logic_route_add.htm&release=264.0.0&type=5 "Identify which elements the flow runs and in what order by connecting the elements on your canvas together. To change the run order, move elements and add or remove connectors.")