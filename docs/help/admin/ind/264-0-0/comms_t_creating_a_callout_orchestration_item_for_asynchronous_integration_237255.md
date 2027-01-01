---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ad35c756ad5bb914099536f6d92602f3a6ea1305ef0a4e294312449137d5daef
title: Creating a Callout Orchestration Item for Asynchronous Integration
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_creating_a_callout_orchestration_item_for_asynchronous_integration_237255.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_creating_a_callout_orchestration_item_for_asynchronous_integration_237255.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c8771b987c6212afca64990ecdeaafbbb88eb0d48694ee33056c9546f806060a
description: "To create a callout orchestration item definition for asynchronous integration:"
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Creating a Callout Orchestration Item for Asynchronous Integration

To create a callout orchestration item definition for asynchronous integration:

1. Click the **Orchestration Plan Definitions** tab.
2. Click the name of a plan where you wish to add the new orchestration item definition. If a plan does not exist, create a plan before creating the orchestration item definition.
3. In the **Orchestration Item Definitions** section, click the **New Orchestration Item Definition** button.
4. From the **Record Type of new record** picklist, select **Callout** and click **Continue**.
    
    The New Orchestration Item Definition appears.
5. Click **Edit**.
6. Click **Save**. The Orchestration Item Definition appears.
7. Click Edit.
8. In the **Vlocity DataRaptor** section:
    
    1. Select encoding styles for order items and fulfillment requests: \[ flat | structure \]
    2. Enter a name for the top node in the formed JSON file, for example, orderItems.
    3. Enter the name of the Request and Response DR Bundles that you have previously created and uploaded into the application.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/images/icon_note.png)
    
    Note
    
    If you're using Winter '22 or later, then in the Request Vlocity DataRaptor Configuration section, enter the name of the appropriate DataRaptor bundles in the Request Omni Data Transform Name and Request Items Omni Data Transform Name fields. Just type the names in the field, and ignore the other fields in that section.
    
    When the Omnistudio license is activated, Order Management uses the Request Omni Data Transform Name and Request Items Omni Data Transform Name fields for payload generation instead of the Vlocity DataRaptor Bundle and Request Items Vlocity DataRaptor Bundle fields.
    
    If you don't see those fields, then you can add them to the layout. See [Edit Page Layouts for Custom Objects](https://help.salesforce.com/s/articleview?id=sf.accessing_layout_custom.htm&type=5)
9. Save your work.