---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 54202223893a8e1a811789e23d637fe13739d782b2c0f2770d710403138ec66a
title: Set Up Mobile Personalization
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/persnl_experience_mobile_personalization_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.persnl_experience_mobile_personalization_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ae1f491ee866240154469738252f807410817bb3cd53a618b1a4fe19c9e1e560
description: Setting up mobile personalization requires configuration across your mobile app code, the Data 360 connector, and the Salesforce Personalization app. Developers complete the technical setup first. You then create and publish experiences.
products:
  - Marketing
  - Salesforce Personalization
  - Marketing Cloud Next
release: "264"
---
# Set Up Mobile Personalization

Setting up mobile personalization requires configuration across your mobile app code, the Data 360 connector, and the Salesforce Personalization app. Developers complete the technical setup first. You then create and publish experiences.

These phases guide you through the complete setup process.

- **Phase I: App and Connector Setup**
    
    - **What's involved**: Integrate Data 360 and Salesforce Personalization modules of the Marketing Cloud Unified Mobile SDK into your app and send engagement and profile data to Data 360. Set the in-app URL on your mobile connector for preview support. Register the components and content zones your app supports in connector setup. Define the matching components and content zones in your app code so the native app knows how to render personalized content and where to display it.
    - **Outcome**: Your mobile app connector is ready to serve personalized experiences. The registered components and content zones are available when developers build templates and users create experiences. QR code preview is enabled via the in-app URL.
    
     
    | Step | Goal |
    | --- | --- |
    | [Configure Your Mobile App for Personalization](https://help.salesforce.com/s/articleView?id=mktg.persnl_experience_mobile_app_configure.htm&release=264.0.0&type=5 "Before you set up personalization, complete the Data 360 configuration for your mobile app. These steps make sure your app sends the data personalization needs and that the connector is ready to deliver personalized content.") | Initialize the SDK, send engagement and profile data to Data 360, and set the in-app URL for preview. |
    | [Register and Define Mobile Personalization Components](https://help.salesforce.com/s/articleView?id=mktg.persnl_experience_mobile_components_register.htm&release=264.0.0&type=5 "Register the components your mobile app supports so that experience templates and personalization experiences can use them. First register components in connector setup. Then define custom components in your app code.") | Register each component in connector setup and define it in your app code. |
    | [Register and Define Mobile Content Zones](https://help.salesforce.com/s/articleView?id=mktg.persnl_experience_mobile_content_zones_register.htm&release=264.0.0&type=5 "Register the content zones your mobile app supports so that personalization experiences can target specific locations in your app. First register content zones in connector setup and connect the allowed components. Then define the matching content zones in your app code.") | Register each content zone in connector setup, connect its allowed components, and define it in your app code. |
- **Phase II: Personalization Engagement Tracking**
    
    - **What's involved**: Configure engagement tracking on the connector so that view, click, and dismiss events are sent to Data 360 when users interact with personalized content. Tracking is configured once per content schema and applies automatically to every personalization point that uses that schema.
    - **Outcome**: User interaction data flows into Data 360, giving you the measurement foundation to improve future personalization.
    
     
    | Step | Goal |
    | --- | --- |
    | [Track Engagement with Personalized Content](https://help.salesforce.com/s/articleView?id=mktg.persnl_experience_mobile_engagement_tracking.htm&release=264.0.0&type=5 "To measure how customers interact with personalized content, configure engagement tracking on your connector. Tracking sends view, click, and dismiss events to Data 360 when users interact with personalized content. Configure tracking once per content schema, and it applies automatically to every personalization point that uses that schema.") | Add tracking events to the connector for each content schema you use. |
- **Phase III: Experience Templates**
    
    - **What's involved**: Create experience templates for the mobile channel. A mobile template references a component from connector setup instead of defining HTML. The template carries the content data that the component renders natively in the app.
    - **Outcome**: Active templates are available in the template picker when you create personalization experiences.
    
     
    | Step | Goal |
    | --- | --- |
    | [Create a Mobile Experience Template](https://help.salesforce.com/s/articleView?id=mktg.persnl_experience_mobile_template_create.htm&release=264.0.0&type=5 "Create an experience template to define how personalized content renders in your mobile app. A mobile template references a component registered in connector setup, which handles the native rendering. The template carries the content data the component displays.") | Build and activate a template that references a mobile component and maps content schema variables. |
- **Phase IV: Personalization Experiences**
    
    - **What's involved**: Create experiences from a personalization point, select an experience template, choose the content zone where the experience appears, preview the experience by scanning a QR code on a device, and then publish it.
    - **Outcome**: The experience is live in your mobile app, delivering personalized content to customers in the right app location.
    
     
    | Step | Goal |
    | --- | --- |
    | [Create a Mobile Personalization Experience](https://help.salesforce.com/s/articleView?id=mktg.persnl_experience_mobile_create.htm&release=264.0.0&type=5 "Create a personalization experience to deliver personalized content to customers in your mobile app. An experience connects a personalization point, an experience template, and a content zone, and specifies where the content appears.") | Configure the experience properties, template, and content zone location. |
    | [Preview a Mobile Personalization Experience with a QR Code](https://help.salesforce.com/s/articleView?id=mktg.persnl_experience_mobile_preview.htm&release=264.0.0&type=5 "Before you publish, preview a personalization experience in your mobile app by scanning a QR code. The QR code opens the experience directly in your app so you can confirm the rendering is correct.") | Verify the experience renders correctly in your app before publishing. |
    | [Publish a Mobile Personalization Experience](https://help.salesforce.com/s/articleView?id=mktg.persnl_experience_mobile_publish.htm&release=264.0.0&type=5 "After confirming that an experience renders correctly in the preview, publish it to make it available to all customers in your mobile app.") | Set the experience to Active to make it live for all customers. |

#### See Also

- [Mobile Personalization Experiences](https://help.salesforce.com/s/articleView?id=mktg.persnl_experience_mobile_personalization.htm&release=264.0.0&type=5 "Mobile personalization lets your team deliver personalized content in a mobile app without rebuilding the app for each new experience. Developers define a set of reusable building blocks one time. You then create and publish personalized experiences on your own, without writing code.")
- [Low-Code Mobile Personalization](https://developer.salesforce.com/docs/marketing/einstein-personalization/guide/personalize-mobile-experiences-lowcode.html)