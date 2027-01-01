---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 28c51713024a20b57a55d1e7014f0f08d8213a2179036293aef0c066aacb9d7d
title: Creating a Callout Orchestration Item Definition
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_creating_a_callout_orchestration_item_definition_235909.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_creating_a_callout_orchestration_item_definition_235909.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d54eda270be4e349cc84e4bf667d5a1203a2c2fc89238f934cfce243884476b7
description: Order Management communicates with external systems using a special orchestration item called a callout (or callout task).
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Creating a Callout Orchestration Item Definition

Order Management communicates with external systems using a special orchestration item called a callout (or callout task).

Before You Begin

- Create an orchestration plan definition. See [Orchestration Plan Definition](https://help.salesforce.com/s/articleView?id=ind.comms_t_orchestration_plan_definition_231046.htm&release=264.0.0&type=5 "Industries Order Management uses orchestration plan definitions to specify how to fulfill orders across a set of fulfillment systems. Orchestration plan definitions group order processing tasks for the fulfillment requests that were created by the decomposition process.")
- Create a System record. See [Create a System Record for Industries Order Management](https://help.salesforce.com/s/articleView?id=ind.comms_t_create_a_system_record_for_industries_ordermanagement_235785.htm&release=264.0.0&type=5 "When setting up an integration adapter, use the System record to hold the API URL for the system that Order Management is integrating with.")
- Create a System Interface record. See [Create a System Interface for Integration](https://help.salesforce.com/s/articleView?id=ind.comms_t_create_a_system_interface_for_integration_235842.htm&release=264.0.0&type=5 "The System Interface defines the endpoint for an API URL that points to an external system. For example, /activate or /reserve. When you create a callout, you point to the system interface.")

1. Click the App Launcher:
    
    ![Lightning App Launcher icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/iom-app_launcher_icn.png)
2. Start typing orchestration, then click **Orchestration Item Definition** in the list of results.
3. On the **Orchestration Item Definitions** page, click **New** to create a definition.
4. Select the **Callout** option, then click **Next**.
    
    ![New Orchestration Item Definition window, with the Callout option selected.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/om_callout_create.png)
5. Enter the appropriate details in the **Orchestration Item Definition Name** field, and then save your work.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/images/icon_note.png)
    
    Note
    
    Once a callout has been sent, you can view the callout payload and any response in the **Request** and **Response** fields of the **Details** page for the orchestration item that sent the callout.

The callout is saved, and associated with the appropriate system interface and orchestration plan definition.