---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dd137a60495fa82f801eb96f0fbf66c5cd3f7466d8d40ca5a999469dcef114ce
title: Deep Linking for the Life Sciences Cloud Mobile App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_mobile_app_deep_linking.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_mobile_app_deep_linking.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 79e014ef5d57bcf0b17b12ee4497a00ebf2048d192a04aadab347e6d1a9d849f
description: Your sales reps rely on their mobile devices to perform complex tasks and navigate between multiple tabs, records, or actions. With deep linking, you can use supported URL schemes to send users directly to the right spot in the Life Sciences Cloud mobile app from a third-party or web app. For example, deep links can open specific records, create a record with prepopulated data, or perform a specific action when the app opens.
products:
  - Life Sciences
release: "264"
---
# Deep Linking for the Life Sciences Cloud Mobile App

Your sales reps rely on their mobile devices to perform complex tasks and navigate between multiple tabs, records, or actions. With deep linking, you can use supported URL schemes to send users directly to the right spot in the Life Sciences Cloud mobile app from a third-party or web app. For example, deep links can open specific records, create a record with prepopulated data, or perform a specific action when the app opens.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

With Salesforce-supported URL schemes, your users can open the Life Sciences Cloud mobile app and perform one of several actions.

- View a specific record.
- Create or update a record with prepopulated data.
- Open a specific tab in the Life Sciences Cloud mobile app.
- Start an action on a specific record page.
- Create an email with a predefined email template and recipients.

Life Sciences deep links work only for users who have the right access to that action, record, or area of the app. If an unauthenticated user taps a deep link, they’re taken to the login page. When the app is locked, users are prompted to enter their PIN. After users log in or enter their PIN, they must tap the link again to view the linked page.

- **[Deep Linking Format for Life Sciences](https://help.salesforce.com/s/articleView?id=ind.lsc_mobile_app_deep_linking_format.htm&release=264.0.0&type=5)**  
    Use the predefined URL scheme for the Life Sciences Cloud mobile app on iOS.
- **[Deep Linking for Visits](https://help.salesforce.com/s/articleView?id=ind.lsc_mobile_app_deep_linking_visits.htm&release=264.0.0&type=5)**  
    The Life Sciences Cloud mobile app supports more URL schemes for visits. Deep links for visits support actions such as opening the Visit Engagement page to create or edit a visit.
- **[Considerations for Life Sciences Deep Links](https://help.salesforce.com/s/articleView?id=ind.lsc_mobile_app_deep_linking_considerations.htm&release=264.0.0&type=5)**  
    When you create deep links to open the Life Sciences Cloud mobile app from external and third-party apps, keep these considerations in mind.