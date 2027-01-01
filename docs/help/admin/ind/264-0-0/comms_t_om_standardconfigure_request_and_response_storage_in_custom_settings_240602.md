---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c8df6cc518d591a8bbe25fd1e9c9cea7eff56f575fe5a404aef90715518b1490
title: "OM Standard: Configure Request and Response Storage in Custom Settings"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_om_standardconfigure_request_and_response_storage_in_custom_settings_240602.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_om_standardconfigure_request_and_response_storage_in_custom_settings_240602.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 32ec5bda4c8bd621562ba83ccb1b1c3b0ad780090822ec4d277e372d137038c4
description: The OrchestrationItemLog custom setting sets whether and where orchestration item requests and responses are stored. To reduce load on the database, you can set the custom setting to "BigObject" or "Off", or set a different value to store the information somewhere else.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# OM Standard: Configure Request and Response Storage in Custom Settings

The **OrchestrationItemLog** custom setting sets whether and where orchestration item requests and responses are stored. To reduce load on the database, you can set the custom setting to "BigObject" or "Off", or set a different value to store the information somewhere else.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/images/icon_note.png)

Note

1. In Lightning Experience, click the gear icon, then select **Setup** from the menu.
    
    ![An image of the Setup button.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/om-setup_btn_setup_sel.png)
2. In the Quick Find box, type Custom Settings, then click **Custom Settings**.
3. Find **XOMSetup**, and click the **Manage** link next to it. If you don't see XOMSetup, then click the **X** from among the letters at the top of the screen to filter out most of the options.
    
    ![The Custom Settings screen, with arrows pointing to the X navigation aid and the XOMSetup list item.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/ompl_xom_setup.png)
4. Next to **OrchestrationItemLog**, click **Edit**.
5. In the XOM Setup Edit window, in the **Value** field, type one of the following options:
    
    - Off: Request and Response information isn’t stored at all, and the extension method isn’t called (so it's not executed in the custom adapters). This setting reduces database load.
    - BigObject: Request and Response information is stored in a Big Object for the orchestration item (and is shown in the Orchestration Item Log section). This setting reduces database load. If you choose this option after an upgrade to, or clean installation of Spring '22, you'll need to drag the Lightning component **Orchestration Item Log** into your Orchestration Item Record page to be able to see the Request and Response fields (see [Add a Lightning Component to a Record Page](https://help.salesforce.com/s/articleView?id=ind.comms_t_add_a_lightning_component_to_a_record_page_240515.htm&release=264.0.0&type=5 "Get your Order Management viewing preferences just right by using the Lightning App Builder to add and arrange Lightning components in your Record page.")).
    - OrchestrationItem: Request and Response information is stored in fields on the orchestration item (in the Interaction Details section). This is the default behavior for release Winter '22 and earlier. Note: We don't recommend that you use this option because the other options provide better database performance.
    
    For more information about the options, see [OM Standard: Request and Response Data Storage](https://help.salesforce.com/s/articleView?id=ind.comms_t_om_standardrequest_and_response_data_storage_240562.htm&release=264.0.0&type=5 "When a callout's Request and Response fields contain too much data, database performance slows down. To avoid that issue, you can instead have Order Management store request and response data in a big object, somewhere else, or not store it at all.").
    
    You can also store request and response information in a different location by overriding the default behavior of the integration adapter. See the `void persistOrchestrationItemLogs` method in [Methods Included with XOMEnhancedSystemInterface](https://help.salesforce.com/s/articleView?id=ind.comms_t_methods_included_with_xomenhancedsysteminterface_235699.htm&release=264.0.0&type=5 "Order Management comes with the XOMEnhancedSystemInterface adapter. That adapter comes with the methods described here, which you can override to allow custom logic.").
6. Click **Save**.

The OrchestrationItemLog custom setting is updated and orchestration item request and response information is stored according to the option you entered.