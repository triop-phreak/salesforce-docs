---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 76289704df17348bb84f71ad4a1ba9bf62c90aa137082a8e87d655eb8d68fc37
title: Life Sciences Cloud (LSC) Apps
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_custom_lwc_apps.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_custom_lwc_apps.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 39d2b8d71b4f13c70de68342e9de18f0d569ee016887b93ea2e44de461988013
description: LSC Apps are custom Lightning web components (LWCs) that you can create and embed on the Life Sciences Cloud mobile app. These apps help you to design and implement complex features and integrations on Lightning pages and in the Life Sciences Cloud mobile app.
products:
  - Life Sciences
release: "264"
---
# Life Sciences Cloud (LSC) Apps

LSC Apps are custom Lightning web components (LWCs) that you can create and embed on the Life Sciences Cloud mobile app. These apps help you to design and implement complex features and integrations on Lightning pages and in the Life Sciences Cloud mobile app.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

Implement LSC apps for specific use cases by embedding them on either record pages or the Home Page. The embedding method determines the component’s functionality and placement.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note Make sure that your users have access to all the fields or objects used in the custom LWCs.

## LSC Apps on Record Pages

On record pages, users can take immediate action on a specific record.

- **LWC Quick Actions**: Launch the LWC from the Quick Action menu on the record page.
- **Inline Components**: Access the component directly on the record page tabs alongside native components. On the iPad app, define a Quick Action on the object in Object Manager with a **Name** field that matches the component name. For example, a component named `lscMobileInline_HelloWorld` requires a Quick Action with the name `lscMobileInline_HelloWorld`. You can also nest multiple LWCs in a single inline component.

## LSC Apps on the Home Page

On the Home Page, users get global access to the custom feature.

- **Inline Components:** Add the custom component to a section of the Home Page.

## Using LSC Apps Offline

LWC quick actions run as web components embedded in the app and communicate directly with the Salesforce server, much like using Salesforce in a browser. When offline mode is off, data saved through an LWC quick action doesn't pass through the app's local database, so the app isn't aware of the change until the next sync pulls it down from the server. When offline mode is on, LWCs can resolve requests from the local database. See [LSC Apps Offline Support](https://help.salesforce.com/s/articleView?id=ind.lsc_custom_lwc_apps_offline_support.htm&release=264.0.0&type=5 "With LSC Apps offline support, your custom Lightning Web Components (LWCs) resolve data requests from the device's local database when the device is offline.").

- **[Create and Add an LWC as an Inline Component on a Record Page](https://help.salesforce.com/s/articleView?id=ind.lsc_customer_engagement_create_and_add_lwc_as_inline_component_on_record_page.htm&release=264.0.0&type=5)**  
    Make your custom Life Sciences Cloud (LSC) apps accessible to users directly from a record page alongside native components in the Life Sciences Cloud mobile app. Create a custom Lightning web component (LWC) and add it to the record page as an inline component.
- **[Create and Add an LWC Quick Action to a Record Page](https://help.salesforce.com/s/articleView?id=ind.lsc_customer_engagement_create_and_add_lwc_quick_action_to_record_page.htm&release=264.0.0&type=5)**  
    Make your custom functionality available from the Quick Action menu of a record page by creating and adding the custom quick action to the record page.
- **[Create and Add an LWC to the Home Page](https://help.salesforce.com/s/articleView?id=ind.lsc_customer_engagement_create_and_add_lwc_to_home_page.htm&release=264.0.0&type=5)**  
    Give users global access to a custom feature from the Home page by creating and adding the custom LWC to the Home page.
- **[Multiple Components in an LSC App](https://help.salesforce.com/s/articleView?id=ind.lsc_custom_lwc_apps_compose_components.htm&release=264.0.0&type=5)**  
    In the Life Sciences Cloud mobile app, the Home Page and each tab on a record page support only one Life Sciences Cloud (LSC) app as an inline component. To combine multiple views or actions in one place, nest custom Lightning web components (LWCs) inside a single inline component. The component limit applies only to the LSC app that you add directly to the page or tab, not to the nested components running inside it.
- **[Sync Changes to the Mobile App](https://help.salesforce.com/s/articleView?id=ind.lsc_customer_engagement_custom_lwc_sync_changes.htm&release=264.0.0&type=5)**  
    Sync your latest changes to the Life Sciences Cloud mobile app by generating a metadata cache.
- **[LSC Apps Offline Support](https://help.salesforce.com/s/articleView?id=ind.lsc_custom_lwc_apps_offline_support.htm&release=264.0.0&type=5)**  
    With LSC Apps offline support, your custom Lightning Web Components (LWCs) resolve data requests from the device's local database when the device is offline.
- **[Custom Lightning Web Components in the Agentforce Chat Window](https://help.salesforce.com/s/articleView?id=ind.lsc_custom_lwc_apps_agentforce_chat.htm&release=264.0.0&type=5)**  
    Show custom Lightning Web Components as agent action responses in the Agentforce chat window on the Life Sciences Cloud mobile app. On the mobile app, components receive parameters differently than on the desktop site, so your LWC code must handle both patterns.

#### See Also

- [Mobile App Development with Lightning Web Components and LWC Offline](https://developer.salesforce.com/docs/atlas.en-us.mobile_offline.meta/mobile_offline/intro.htm)
- [Offline Considerations and Limitations](https://developer.salesforce.com/docs/atlas.en-us.mobile_offline.meta/mobile_offline/considerations_and_limitations.htm)
- [Custom Lightning Page Components](https://help.salesforce.com/s/articleView?id=platform.lightning_page_components_custom.htm&language=en_US)
- [Base Components Support](https://developer.salesforce.com/docs/atlas.en-us.mobile_offline.meta/mobile_offline/considerations_base_components_support.htm)