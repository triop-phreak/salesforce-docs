---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b55bf655131b034762494b569bd150ba354c3477b76b01a76f7d44ac03746071
title: Create Orchestration Item Definitions in a Fulfillment Diagram
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/order_mgmt_create_orchestration_item_definitions_in_a_fulfilment_diagram.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.order_mgmt_create_orchestration_item_definitions_in_a_fulfilment_diagram.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d0d9f5c7d4134ccca07712fb27e6020d29458036c4ec4e6991acb0b97ec5d278
description: After you've added your orchestration plan definition to the diagram, you can then create orchestration item definitions.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Create Orchestration Item Definitions in a Fulfillment Diagram

After you've added your orchestration plan definition to the diagram, you can then create orchestration item definitions.

For information about the different orchestration item types, see [Orchestration Item Types](https://help.salesforce.com/s/articleView?id=ind.comms_t_orchestration_item_types_231420.htm&release=264.0.0&type=5 "Orchestration plans use orchestration item types to define actions for orchestration items. Actions are triggered when an item reaches the Ready state.").

1. Open the diagram where you want to create orchestration item definitions (see [Open an Existing Fulfillment Diagram](https://help.salesforce.com/s/articleView?id=ind.order_mgmt_open_an_existing_fulfilemnt_diagram.htm&release=264.0.0&type=5 "Open an existing diagram to continue your fulfillment design work or make changes.")).
2. In the diagram, in the orchestration plan definition swimlane you want to add orchestration items to, click the **Plus** button to the right of the page.
    
    ![A swimlane has the Plus button highlighted.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/om-plus_btn_add_orch_item.png)
    
    Each orchestration plan definition or scenario in the diagram has its own swimlane. Each swimlane features the same **Plus** button to create orchestration items.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/images/icon_note.png)
    
    Note Each swimlane can show a maximum of 30 orchestration items, and a maximum of 30 incoming and 30 outgoing dependencies.
3. In the **New Orchestration Item Definition** page, select the item type, and then click **Next**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/images/icon_note.png)
    
    Note You can also view or create orchestration items outside of a diagram. See [View or Create an Orchestration Item Definition](https://help.salesforce.com/s/articleView?id=ind.comms_t_view_or_create_an_orchestration_item_definition_232030.htm&release=264.0.0&type=5 "Edit, examine, or create an orchestration item definition from the relevant Orchestration Plan Definition, or open Orchestration Item Definitions from the App launcher.").
4. In the **New Orchestration Item Definition** page, enter the orchestration item information and then click **Save**.

The orchestration item definition is added to the diagram. To add more orchestration item definitions, repeat the steps in this topic. After you have two orchestration item definitions in your diagram, you can then create dependencies for them.