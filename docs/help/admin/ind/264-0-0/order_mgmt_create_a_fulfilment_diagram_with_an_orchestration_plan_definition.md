---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5fe4d172e13b74e37b2522acd49274ebcd3dea0465817385e95aa581d5e3eebc
title: Create a Fulfillment Diagram with an Orchestration Plan Definition
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/order_mgmt_create_a_fulfilment_diagram_with_an_orchestration_plan_definition.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.order_mgmt_create_a_fulfilment_diagram_with_an_orchestration_plan_definition.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 610adde4d28b92252a77b77fe3808dc016ccb2657c893541eef71ad11502ea53
description: The first step in the fulfillment designer is to create a fulfillment diagram and then add an orchestration plan definition into the diagram. You can create a new orchestration plan definition or import existing ones into the diagram.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Create a Fulfillment Diagram with an Orchestration Plan Definition

The first step in the fulfillment designer is to create a fulfillment diagram and then add an orchestration plan definition into the diagram. You can create a new orchestration plan definition or import existing ones into the diagram.

A fulfillment diagram is the visual canvas that allows you to manage your design-time fulfillment. Diagrams are saved and you can come back and work on them any time you like. For more information about orchestration plan definitions, see [Orchestration Plan Definition](https://help.salesforce.com/s/articleView?id=ind.comms_t_orchestration_plan_definition_231046.htm&release=264.0.0&type=5 "Industries Order Management uses orchestration plan definitions to specify how to fulfill orders across a set of fulfillment systems. Orchestration plan definitions group order processing tasks for the fulfillment requests that were created by the decomposition process.").

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/images/icon_note.png)

Note One diagram can display a maximum of 30 orchestration plan definitions.

1. In Lightning Experience, click the App Launcher:
    
    ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/iom-app_launcher_icn.png)
2. In the search field, start typing Fulfilment Designer, and then select **Fulfilment Designer** from the list below.
    
    ![In the App section of the search results, The Fulfilment Designer app is highlighted.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/om_fulfilment_designer_search_app.png)
3. In the Fulfilment Diagrams page, click **New**.
4. In the New Fulfilment Diagram window, give the diagram a name, and then click **Save**.
5. In the Fulfilment Diagram page, choose one of the following options:
    
    - To create a new orchestration plan definition in the diagram: Click **New Plan Definition**.
        
        ![The New Plan Definition button is highlighted.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/om_new_plan_definition_btn.png)
        
        In the window that opens, follow the prompts to add the new orchestration plan definition, and then click **Save**.
    - To import an existing orchestration plan definition from the org into the diagram: Click **Import**, and then select **Orchestration Plan Definitions**.
        
        ![The Import drop-down menu shows the Orchestration Plan Definitions option highlighted](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/om_import_menu_orch_plan_def.png)
        
        In the window that opens, follow the prompts to search for and import the orchestration plan definition, and then click **Import**. (You can import multiple orchestration plan definitions at once, up to a maximum of 30.)

The orchestration plan definition is added to the diagram. You can now add orchestration items and create dependencies.