---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f8f97005e82d104d90f3973540f420dc39becfbc10d8ef0b6bcc2ab5c1f1a568
title: Configure Your Mobile App for Personalization
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/persnl_experience_mobile_app_configure.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.persnl_experience_mobile_app_configure.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 835d40ca2eb4d621fbbc0b6a99f2bd45a2bec969ece265ca395c123bc9e3ce5c
description: Before you set up personalization, complete the Data 360 configuration for your mobile app. These steps make sure your app sends the data personalization needs and that the connector is ready to deliver personalized content.
products:
  - Marketing
  - Salesforce Personalization
  - Marketing Cloud Next
release: "264"
---
# Configure Your Mobile App for Personalization

Before you set up personalization, complete the Data 360 configuration for your mobile app. These steps make sure your app sends the data personalization needs and that the connector is ready to deliver personalized content.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d16777e38">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d16777e38 ">To configure a mobile app connection:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d16777e38 ">Data Cloud Architect</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d16777e38 ">To integrate the SDK in your app code:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d16777e38 ">Access to mobile app code</td>

          </tr>
        </tbody>
      </table>

- Have the custom URL scheme for your app ready. You set this as the in-app URL on the connector during setup.
- Identify the Data 360 connector for your mobile app.
- Confirm your app targets a supported platform: iOS, Android, React Native, or Flutter.

1. Integrate and initialize the Salesforce Personalization module of the Marketing Cloud Unified Mobile SDK in your app.
    
    See [Low-Code Mobile Personalization](https://developer.salesforce.com/docs/marketing/einstein-personalization/guide/personalize-mobile-experiences-lowcode.html) on Salesforce Developer Docs. Select your platform (iOS, Android, React Native, or Flutter) from the guide for SDK initialization steps.
2. Set up engagement data collection to send engagement data from your app to Data 360.
    
    See [Capture Engagement Data](https://developer.salesforce.com/docs/data/data-cloud-engagement-mobile-sdk/guide/c360a-api-engagement-mobile-sdk-capturing-engagement-data.html) on Salesforce Developer Docs.
3. Set up profile data collection to send profile data from your app to Data 360.
    
    See [Capture Profile Data](https://developer.salesforce.com/docs/data/data-cloud-engagement-mobile-sdk/guide/c360a-api-engagement-mobile-sdk-capturing-profile-data.html) on Salesforce Developer Docs. Select your platform (iOS, Android, React Native, or Flutter) from the guide for profile data collection steps.
4. Set the in-app URL on your Mobile App Connector.
    1. From Setup, in the Quick Find box, enter **Data Cloud Setup**, and then select **Data Cloud Setup**.
    2. Select **Websites and Mobile Apps**, and then select your mobile connector.
    3. Select the **Personalization** tab.
    4. For **Mobile Preview Base URL**, enter the custom URL scheme registered in your app (for example, `myapp://personalization-preview`).
    5. Select **Save**.

After these steps, your mobile app connector is ready for personalization setup.

#### See Also

- [Register and Define Mobile Personalization Components](https://help.salesforce.com/s/articleView?id=mktg.persnl_experience_mobile_components_register.htm&release=264.0.0&type=5 "Register the components your mobile app supports so that experience templates and personalization experiences can use them. First register components in connector setup. Then define custom components in your app code.")