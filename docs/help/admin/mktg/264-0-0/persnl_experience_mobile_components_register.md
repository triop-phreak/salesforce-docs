---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dafd4c279d334a07ed1a688288b33fb9ef87e80cf6a03787fe8c6bb9237de80e
title: Register and Define Mobile Personalization Components
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/persnl_experience_mobile_components_register.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.persnl_experience_mobile_components_register.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6a57d4cdb8bc860716622ce2f24c62ec5d19b35f16ab594224cce3dde693a3c9
description: Register the components your mobile app supports so that experience templates and personalization experiences can use them. First register components in connector setup. Then define custom components in your app code.
products:
  - Marketing
  - Salesforce Personalization
  - Marketing Cloud Next
release: "264"
---
# Register and Define Mobile Personalization Components

Register the components your mobile app supports so that experience templates and personalization experiences can use them. First register components in connector setup. Then define custom components in your app code.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d27095e38">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d27095e38 ">To register components in connector setup:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d27095e38 ">Data Cloud admin</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d27095e38 ">To define custom components in your app code:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d27095e38 ">Access to mobile app code</td>

          </tr>
        </tbody>
      </table>

A component is native code in your mobile app that renders personalized content. Unlike web templates, which use HTML and CSS, mobile components live in the app's native codebase and handle rendering independently of the Personalization platform.

- Your mobile app connector is configured. See [Configure Your Mobile App for Personalization](https://help.salesforce.com/s/articleView?id=mktg.persnl_experience_mobile_app_configure.htm&release=264.0.0&type=5 "Before you set up personalization, complete the Data 360 configuration for your mobile app. These steps make sure your app sends the data personalization needs and that the connector is ready to deliver personalized content.").

1. From Setup, in the Quick Find box, enter **Data Cloud Setup**, and then select **Data Cloud Setup**.
2. Select **Websites and Mobile Apps**, and then select your mobile connector.
3. Select the **Personalization** tab.
4. In **Mobile Personalization Configuration**, select **Components**, and then select **Add Component**.
5. Enter the component details.
    
     
    | Field | Action |
    | --- | --- |
    | Component Name | Enter the component name from your app code. |
    | Description | Describe what this component renders (for example, Displays a promotional banner). |
6. Select **Save**.
7. To use out-of-the-box components, reference these components in your connector setup.
    
      
    | Component | API Name | Description |
    | --- | --- | --- |
    | Salesforce Banner | Salesforce\_Personalization\_Banner | Displays promotional banners and announcements. |
    | Salesforce Recommendations | Salesforce\_Recommendations | Displays personalized product recommendations. |
8. To support content types beyond the out-of-the-box components, define custom components in your mobile app code.
    
    Each custom component is native code that renders personalized content and matches a component name registered in connector setup. See [Low-Code Mobile Personalization](https://developer.salesforce.com/docs/marketing/einstein-personalization/guide/personalize-mobile-experiences-lowcode.html) on Salesforce Developer Docs. Select your platform (iOS, Android, React Native, or Flutter) from the guide for implementation guides and code examples for defining components.

The component appears in the Components list for the connector.

#### See Also

- [Register and Define Mobile Content Zones](https://help.salesforce.com/s/articleView?id=mktg.persnl_experience_mobile_content_zones_register.htm&release=264.0.0&type=5 "Register the content zones your mobile app supports so that personalization experiences can target specific locations in your app. First register content zones in connector setup and connect the allowed components. Then define the matching content zones in your app code.")
- [Create a Mobile Experience Template](https://help.salesforce.com/s/articleView?id=mktg.persnl_experience_mobile_template_create.htm&release=264.0.0&type=5 "Create an experience template to define how personalized content renders in your mobile app. A mobile template references a component registered in connector setup, which handles the native rendering. The template carries the content data the component displays.")