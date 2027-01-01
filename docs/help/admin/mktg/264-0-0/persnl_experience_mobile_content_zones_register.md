---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a7983a95172b3a778fc317c53d2f6faa0cbe896d028cff3ebcdd3733c717877f
title: Register and Define Mobile Content Zones
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/persnl_experience_mobile_content_zones_register.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.persnl_experience_mobile_content_zones_register.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c53f9e1d41f07d2cf97503cf8e8f13cea11108cacf25ab9889a05afc4de4f106
description: Register the content zones your mobile app supports so that personalization experiences can target specific locations in your app. First register content zones in connector setup and connect the allowed components. Then define the matching content zones in your app code.
products:
  - Marketing
  - Salesforce Personalization
  - Marketing Cloud Next
release: "264"
---
# Register and Define Mobile Content Zones

Register the content zones your mobile app supports so that personalization experiences can target specific locations in your app. First register content zones in connector setup and connect the allowed components. Then define the matching content zones in your app code.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d25107e38">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d25107e38 ">To register content zones in connector setup:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d25107e38 ">Data Cloud admin</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d25107e38 ">To define content zones in your app code:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d25107e38 ">Access to mobile app code</td>

          </tr>
        </tbody>
      </table>

A content zone is a placeholder in your mobile app where personalized content appears. In mobile personalization, each content zone is connected to a specific set of allowed components, giving you control over what can render in each app location.

When you register a content zone, you connect the components that can render in it. This controls what business users can select when they configure experiences for each app location.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-personalization-264-0-0-production-enus/a0333848-4ac6-4276-8ef1-c982634d78e0/images/icon_note.png)

Note A content zone lists the components allowed to render in it, giving you fine-grained control over each app location. For example, a Loyalty Promotion zone can allow only the Promotions component, while a Home screen zone can allow both a banner and product recommendations. This relationship also drives experience setup. When a business user picks a content zone for a personalization experience, only content zones that support the template's component are listed.

- Your mobile app connector is configured. See [Configure Your Mobile App for Personalization](https://help.salesforce.com/s/articleView?id=mktg.persnl_experience_mobile_app_configure.htm&release=264.0.0&type=5 "Before you set up personalization, complete the Data 360 configuration for your mobile app. These steps make sure your app sends the data personalization needs and that the connector is ready to deliver personalized content.").
- Each component you want to allow in a content zone is already registered. See [Register and Define Mobile Personalization Components](https://help.salesforce.com/s/articleView?id=mktg.persnl_experience_mobile_components_register.htm&release=264.0.0&type=5 "Register the components your mobile app supports so that experience templates and personalization experiences can use them. First register components in connector setup. Then define custom components in your app code.").

1. From Setup, in the Quick Find box, enter **Data Cloud Setup**, and then select **Data Cloud Setup**.
2. Select **Websites and Mobile Apps**, and then select your mobile connector.
3. Select the **Personalization** tab.
4. In **Mobile Personalization Configuration**, select **Content Zones**, and then select **Add Content Zone**.
5. Enter the content zone details.
    
     
    | Field | Action |
    | --- | --- |
    | Content Zone Identifier | Enter the content zone ID from your app code. |
    | Label | Enter a name that business users recognize during experience setup (for example, Home Screen Hero). |
    | Description | Describe where this zone appears in your app (for example, Banner at the top of the home screen). |
6. Under **Connected Components**, move each component that can render in this zone from **Available Components** to **Connected Components**.
7. Select **Save**.
8. Define the matching content zone in your app code. The content zone identifier in your code must match the identifier you registered.
    
    A content zone definition can include these settings.
    
     
    | Setting | Description |
    | --- | --- |
    | Name | The content zone identifier that matches connector setup. |
    | Allowed components | The components that can render in this zone. |
    | Loading | The loading behavior while personalized content is retrieved. |
    | Fallback | The content to show when no personalized content is available. |
    | Pull to refresh | Whether the zone refreshes content on a pull-to-refresh gesture. |
    | Engagement tracking | How the SDK tracks interactions in this zone. |
    
    See [Low-Code Mobile Personalization](https://developer.salesforce.com/docs/marketing/einstein-personalization/guide/personalize-mobile-experiences-lowcode.html) on Salesforce Developer Docs for information on registering content zones. Select your platform (iOS, Android, React Native, or Flutter) from the guide for implementation guides and code examples for defining content zones.

The content zone appears in the Content Zones list, along with its connected components.

#### See Also

- [Track Engagement with Personalized Content](https://help.salesforce.com/s/articleView?id=mktg.persnl_experience_mobile_engagement_tracking.htm&release=264.0.0&type=5 "To measure how customers interact with personalized content, configure engagement tracking on your connector. Tracking sends view, click, and dismiss events to Data 360 when users interact with personalized content. Configure tracking once per content schema, and it applies automatically to every personalization point that uses that schema.")
- [Create a Mobile Experience Template](https://help.salesforce.com/s/articleView?id=mktg.persnl_experience_mobile_template_create.htm&release=264.0.0&type=5 "Create an experience template to define how personalized content renders in your mobile app. A mobile template references a component registered in connector setup, which handles the native rendering. The template carries the content data the component displays.")