---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b1f936fee4ba8e2bc41b1643689b71d367c4187a8518fcef0fca245324e0aba0
title: Salesforce Omnichannel Inventory Flow Core Actions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/flow_ref_elements_oci_actions_list.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_oci_actions_list.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 22eb6da65571b081df38cd3b89e18dd5f3f05c575541a9dc284c70a99f5cf5dd
description: Salesforce Omnichannel Inventory provides several core actions for implementing inventory functionality in flows. To add one of these actions to your flow, add an Action element. Then select the Omnichannel Inventory Service category, and search for the appropriate action.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Salesforce Omnichannel Inventory Flow Core Actions

Salesforce Omnichannel Inventory provides several core actions for implementing inventory functionality in flows. To add one of these actions to your flow, add an Action element. Then select the **Omnichannel Inventory Service** category, and search for the appropriate action.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.flow_ref_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions and user interfaces that support Flow Builder. Some Flow Builder features integrate with other Salesforce products that require additional licenses.">View supported editions.</a></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">This feature requires the Salesforce Omnichannel Inventory add-on. To purchase, contact your Salesforce account executive.</td></tr></tbody></table>

These actions use Apex-defined input and output variables that map to input and output classes in the Apex ConnectApi namespace. For more information on using Apex-defined variables in flows, see [Considerations for the Apex-Defined Data Type](https://help.salesforce.com/s/articleView?id=platform.flow_considerations_apex_data_type.htm&release=264.0.0&type=5 "Understand these considerations when you’re building flows that include an Apex-defined data type.").

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_important.png)

Important A flow that uses Omnichannel Inventory actions must have a runtime API version of 52.0 or later. If possible, always use the latest API version in your flows.

- **[Create Reservation Action](https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_oci_actions_create_reservation.htm&release=264.0.0&type=5)**  
    In Omnichannel Inventory, create one or more inventory reservations at a location or location group.
- **[Fulfill Reservation Action](https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_oci_actions_fulfill_reservation.htm&release=264.0.0&type=5)**  
    In Omnichannel Inventory, fulfill one or more inventory reservations at a location.
- **[Get Availability Action](https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_oci_actions_get_availability.htm&release=264.0.0&type=5)**  
    In Omnichannel Inventory, get inventory availability data for one or more products at one or more inventory locations or location groups.
- **[Release Reservation Action](https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_oci_actions_release_reservation.htm&release=264.0.0&type=5)**  
    In Omnichannel Inventory, release one or more inventory reservations.
- **[Transfer Reservation Action](https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_oci_actions_transfer_reservation.htm&release=264.0.0&type=5)**  
    In Omnichannel Inventory, transfer one or more inventory reservations between locations or location groups. This action reduces the reserved quantity at the source and increases it at the destination. It doesn’t change physical quantities.

#### See Also

- [Add and Edit Elements](https://help.salesforce.com/s/articleView?id=platform.flow_build_elements.htm&release=264.0.0&type=5 "Use elements to define actions that the flow can run. When they’re on the canvas, connect them to create the order in which they run.")