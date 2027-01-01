---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fc1c4b7dca343f50ec9d69cf92628a84564a499dae29529182f393d70bf9ce59
title: Manage Dependencies in a Fulfillment Diagram
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/order_mgmt_manage_dependencies_in_a_fulfillment_diagram.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.order_mgmt_manage_dependencies_in_a_fulfillment_diagram.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0d7ef94540f56db1534f9234bcb9beff333c1ea484570b117eaf0bc903bb7ff6
description: In a diagram, you can edit or delete dependency definitions, and you can change the source orchestration item for a dependency.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Manage Dependencies in a Fulfillment Diagram

In a diagram, you can edit or delete dependency definitions, and you can change the source orchestration item for a dependency.

1. Open the diagram that has the dependency you want to manage (see [Open an Existing Fulfillment Diagram](https://help.salesforce.com/s/articleView?id=ind.order_mgmt_open_an_existing_fulfilemnt_diagram.htm&release=264.0.0&type=5 "Open an existing diagram to continue your fulfillment design work or make changes.")).
2. On the orchestration item that contains the dependency, depending on which dependency you want to manage, click either the **Sources** or **Dependent** dropdown arrow.
3. In the **Manage Dependencies** dropdown menu that opens, select the dependency.
    
    ![The Sources dropdown arrow is highlighted. A dependency appears in the Manage Dependencies menu and is highlighted.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/om-dependency_menu_slct.png)
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/images/icon_note.png)
    
    Note If an orchestration item has a dependency with another orchestration item that is not in the diagram, the menu shows a **Hidden Dependencies** section, which shows the name of that dependency. You can't select that dependency, but it's there to let you know that a dependency outside the diagram exists.
    
    The two orchestration items that form the dependency are now highlighted in the diagram:
    
    ![Autotask 1 and NOVA 01D1 orchestration items.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/om-dependencies_highlighted.png)
    
    There's also a small dropdown arrow that appears on the dependency arrow.
4. On the dependency arrow, click the drop-down arrow, and then select the option you want.
    
    ![Option menu showing Change Source, Edit, and Delete dependency defintion.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/om-dependency_drp_dwn_menu_slct.png)
    
    - **Change Source Orchestration Item**: Select this option if you want to change the dependency definition's source item to an item that exists within the same diagram (it does not have to exist in the same swimlane). After you select this option, all eligible source items will feature a Plus icon, which you can click to make that item a source item in the dependency.
    - **Edit Dependency Definition**: Select this option to change the dependency definition name, scope, or the source item to an item that exists outside the current diagram. Make these changes in the **Edit** window that opens.
    - **Delete Dependency Definition**: Select this option to delete the dependency definition from the system. The related orchestration item definitions are unaffected and stay in the diagram. Only the dependency definition is deleted.

The diagram is updated with your changes. If your changes don't appear, try refreshing the diagram.