---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 488b9ddce62a49a2f7c9997fdb286d205e46c92816833fdc528258d51c9a9681
title: Add the Related Order option to Orchestration Dependency Definition Scope
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/order_mgmt_add_related_order_orch_dependency_definition_scope.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.order_mgmt_add_related_order_orch_dependency_definition_scope.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ae9185b4259583bcfe8155f5a55d526cba7a935e209e8b46ae6fed3cbbd8929a
description: To take advantage of related orders, you must add the Related Order scope option to fields and relationships.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Add the Related Order option to Orchestration Dependency Definition Scope

To take advantage of related orders, you must add the Related Order scope option to fields and relationships.

1. From the gear icon, click **Setup**.
    
    ![An image of the Setup button.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/om-setup_btn_setup_sel.png)
2. Click the **Object Manager** tab.
3. In the Quick Find box, type orchestration to filter the list, then click **Orchestration Dependency Definition**.
    
    ![The object manager, with the word "orchestration" in the search box.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/om_object_list_orch_dep.png)
4. In the left sidebar, click **Fields and Relationships** to open the Fields and Relationships page on the right.
    
    ![The Object Manager, with the Fields & Relationships option highlighted.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/om_field_relation.png)
5. In the **Field Label** column, click **Scope**. The **Scope** custom field window opens.
    
    ![The Fields & Relationships section of the Object Manager, with Scope highlighted.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/om_field_relation_scope.png)
6. Scroll down to the **Values** section and do one of the following things:
    
    - If the **Values** column of the **Values** section contains an item called **Related Order**, then you're done! The item has already been added.
    - If the **Values** column of the **Value** section does not contain an item called **Related Order**, then you must add one: Click **New**.
    
    ![The Values section of the Fields & Relationships page, with the New button highlighted.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/om_new_pick_value.png)
7. In the Add Picklist Values field, type Related Order and click **Save**.
    
    ![The Add Picklist Values window with "Related Order" entered in the field, and the Save button highlighted.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/om_orch_field_related.png)