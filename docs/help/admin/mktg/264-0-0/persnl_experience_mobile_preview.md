---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ddc13993aea477442914330e8820460299dbfba8010cea310097dcb248069387
title: Preview a Mobile Personalization Experience with a QR Code
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/persnl_experience_mobile_preview.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.persnl_experience_mobile_preview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 75a8126953a3b62ad4727cc50d7c09ce60355e22890ea6d11f899b9b8f7bccab
description: Before you publish, preview a personalization experience in your mobile app by scanning a QR code. The QR code opens the experience directly in your app so you can confirm the rendering is correct.
products:
  - Marketing
  - Salesforce Personalization
  - Marketing Cloud Next
release: "264"
---
# Preview a Mobile Personalization Experience with a QR Code

Before you publish, preview a personalization experience in your mobile app by scanning a QR code. The QR code opens the experience directly in your app so you can confirm the rendering is correct.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d8420e38">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d8420e38 ">To preview personalization experiences:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d8420e38 ">Personalization user</td>

          </tr>
        </tbody>
      </table>

- The experience is configured through the Personalization Experience Location step. See [Create a Mobile Personalization Experience](https://help.salesforce.com/s/articleView?id=mktg.persnl_experience_mobile_create.htm&release=264.0.0&type=5 "Create a personalization experience to deliver personalized content to customers in your mobile app. An experience connects a personalization point, an experience template, and a content zone, and specifies where the content appears.").
- The mobile app is installed on your preview device.
- The Salesforce Personalization module of the Marketing Cloud Unified Mobile SDK is integrated into the app.
- A custom URL scheme is registered in your app for personalization previews.
    - iOS: Register a custom URL scheme in your app's Info.plist.
        
        See [Register your URL scheme](https://developer.apple.com/documentation/xcode/defining-a-custom-url-scheme-for-your-app#Register-your-URL-scheme).
    - Android: Configure a custom deep link intent filter in your app's manifest.
        
        See [Create deep links](https://developer.android.com/training/app-links/create-deeplinks)
- The Mobile App Connector is configured in Data 360, and the **Mobile Preview Base URL** is set on the connector using the custom URL scheme registered in your app.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-personalization-264-0-0-production-enus/a0333848-4ac6-4276-8ef1-c982634d78e0/images/icon_note.png)

Note The QR code is valid for 5 minutes and refreshes automatically. If it expires, scan the new code.

1. On the **Preview and Publish** step, set the preview controls.
    
     
    | Field | Action |
    | --- | --- |
    | Personalization Decision or Cohort | Select a decision to preview content based only on that decision. If an experiment is defined on the personalization point, its cohorts appear at the top of the menu. |
    | Individual ID | Enter an Individual ID to preview as that user. By default, the preview uses your current user. |
    | Anchor Item | Enter an item ID to preview recommendations relative to that item. The anchor item is excluded from its own results. |
2. Scan the QR code with your mobile device to open the preview in your app.
3. If needed, select **Copy Link** to copy the preview URL and open it manually on your device.
4. Navigate to the app screen that contains the content zone you're personalizing.

The experience renders in your app with the decision, individual, and anchor item you selected.

#### See Also

- [Publish a Mobile Personalization Experience](https://help.salesforce.com/s/articleView?id=mktg.persnl_experience_mobile_publish.htm&release=264.0.0&type=5 "After confirming that an experience renders correctly in the preview, publish it to make it available to all customers in your mobile app.")
- [Create a Mobile Personalization Experience](https://help.salesforce.com/s/articleView?id=mktg.persnl_experience_mobile_create.htm&release=264.0.0&type=5 "Create a personalization experience to deliver personalized content to customers in your mobile app. An experience connects a personalization point, an experience template, and a content zone, and specifies where the content appears.")
- [Low-Code Mobile Personalization](https://developer.salesforce.com/docs/marketing/einstein-personalization/guide/personalize-mobile-experiences-lowcode.html)