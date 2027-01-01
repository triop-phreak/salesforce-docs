---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b8d6bdd1a33350c1d2c34e201fb8af905e8462e485551bb7818b16a68bb86b09
title: Create a System Interface for Integration
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_create_a_system_interface_for_integration_235842.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_create_a_system_interface_for_integration_235842.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 436372583d48cd857664b1f0a886f30fc55869452912e2daf4fe96aa1532737c
description: The System Interface defines the endpoint for an API URL that points to an external system. For example, /activate or /reserve. When you create a callout, you point to the system interface.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Create a System Interface for Integration

The **System Interface** defines the endpoint for an API URL that points to an external system. For example, `/activate` or `/reserve`. When you create a callout, you point to the system interface.

Before You Begin, Create a system record. See [Create a System Record for Industries Order Management](https://help.salesforce.com/s/articleView?id=ind.comms_t_create_a_system_record_for_industries_ordermanagement_235785.htm&release=264.0.0&type=5 "When setting up an integration adapter, use the System record to hold the API URL for the system that Order Management is integrating with.")

The final callout combines the URL you put in the **System** record with the endpoint that you enter here in the **System Interface** record. For example, if you enter https://externalsystem.com in the **System** record, and /activate in the **System Interface** record, the callout is: https://externalsystem.com/activate

1. Click the App Launcher:
    
    ![Lightning App Launcher icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/iom-app_launcher_icn.png)
2. Start typing systems, then click **Systems** in the list of results.
    
    ![The search results with the search term "systems" highlighted, and the search result "systems" highlighted.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/om_system_app.png)
3. On the **System** page, click either the System link at the top or bottom. The number in parentheses indicates how many system interfaces are associated with the system.
    
    ![The System window with System highlighted in a box.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/om_system_interface.png)
4. Click **New**. The **New System Interface** window opens.
5. Fill in the fields for the new System Interface.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/images/icon_note.png)
    
    Note
    
    Enter a class in the **Implementation** field. Use one of the included adapters, or a custom class that you've created yourself.
    
    ![The New System Interface window.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/om_system_interface_new.png)
6. Click **Save**.

The System Interface is ready to be used in a callout.

[Creating a Callout Orchestration Item Definition](https://help.salesforce.com/s/articleView?id=ind.comms_t_creating_a_callout_orchestration_item_definition_235909.htm&release=264.0.0&type=5 "Order Management communicates with external systems using a special orchestration item called a callout (or callout task).")