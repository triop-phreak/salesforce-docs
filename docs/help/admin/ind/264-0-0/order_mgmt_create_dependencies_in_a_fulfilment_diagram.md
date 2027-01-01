---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d614c3332bcf663ff121329c5faee04ac01abb823383b900af7fffaf9f94160e
title: Create Dependencies in a Fulfillment Diagram
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/order_mgmt_create_dependencies_in_a_fulfilment_diagram.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.order_mgmt_create_dependencies_in_a_fulfilment_diagram.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6987901a1a3e3af3cecfbf097d3c5537525f0ea254a7fa35c579a6bf88d80711
description: In a fulfillment diagram, you can easily choose which orchestration item definitions you want to make dependent on others. You can only create one dependency at a time.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Create Dependencies in a Fulfillment Diagram

In a fulfillment diagram, you can easily choose which orchestration item definitions you want to make dependent on others. You can only create one dependency at a time.

When creating dependencies in a fulfillment diagram, only the "Depends on" dependency type is supported for orchestration items, and the "Should be processed before" dependency type isn't supported. However, dependencies created outside of a fulfillment diagram do support the "Should be processed before" dependency type inside a diagram. For more information about dependencies, see [Orchestration Item Dependencies](https://help.salesforce.com/s/articleView?id=ind.comms_t_orchestration_item_dependencies_231926.htm&release=264.0.0&type=5 "Orchestration dependency definitions specify the dependencies among orchestration items, either within a single plan or between orchestration items from different orchestration plans.").

A "source" orchestration item is one that has other orchestration items dependent on it.

1. Open the diagram where you want to create dependencies (see [Open an Existing Fulfillment Diagram](https://help.salesforce.com/s/articleView?id=ind.order_mgmt_open_an_existing_fulfilemnt_diagram.htm&release=264.0.0&type=5 "Open an existing diagram to continue your fulfillment design work or make changes.")).
2. Choose one of the following options:
    
    - **To make an item dependent:** In the diagram, on the orchestration item that you want to make dependent, click the icon on the bottom-left.
        
        ![An orchestration item with the bottom-left button highlighted.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/om-make_dependent_icon.png)
    - **To make an item a source:** In the diagram, on the orchestration item that you want to make a source, click the icon on the bottom-right.
        
        ![An orchestration item with the bottom-right button highlighted.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/om-make_source_item_icon.png)
        
        Whether you clicked the bottom-left or right icon, all eligible orchestration items that you can make dependent or a source now have a Plus icon on them:
        
        ![An orchestration item with the Plus icon highlighted.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/om-plus_icon_dependent_items.png)
3. Choose one of the following options:
    
    - **If you chose to make an item dependent in the previous step:** Click the Plus icon on the source orchestration item that you want to make the item dependent on.
    - **If you chose to make an item a source item in the previous step:** Click the Plus icon on the orchestration item that you want to make dependent on the source item.
    
    If you need to start again or want to cancel, click the **X** button on the selected orchestration item, or press the **ESC** key.
4. In the **Create/Edit Orchestration Dependency Definition** window, enter a name and choose a scope. (For information about the different scopes, see [Orchestration Scope](https://help.salesforce.com/s/articleView?id=ind.comms_t_orchestration_scope_232077.htm&release=264.0.0&type=5 "The Scope field on an orchestration plan definition defines a default scope for orchestration items contained by a plan if the item does not have a scope defined.").)
    
    The **Orchestration Item Definition** field shows the dependent orchestration item. The **Dependency Item Definition** field shows the source item.![The Create/Edit Orchestration Dependency Definition window.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/om-dependent_source_items_eg.png)
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/images/icon_note.png)
    
    Note The **Dependency Type** field only allows the **Depends On** option, which means your dependent item will execute after the source item.
5. Click **Save**.
    
    The dependency definition is created for the orchestration item definitions. The diagram is updated and an arrow shows the dependency, with the arrow pointing out from the source item and towards the dependent item. At the bottom of the items, the words "Dependent" and "Sources" and a corresponding number indicate how many of each type of dependency an item has.
    
    ![Two orchestration item definitions are shown in the diagram. An arrow points to the dependent orchestration item.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/om-dependency_arrow_diagram.png)