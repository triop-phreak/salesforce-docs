---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 87e4fcb03be9049f70352e66395a0115d8b445c4c577df2b034ef4e7d744e56b
title: Recommendations and Considerations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/mfs_offline_recs_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.mfs_offline_recs_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7c9df99a3ef2ebdda2931237bb0bc9d9bccb8025a64658ad8c9053663c065f7e
description: Before you set up and use the Field Service mobile app, learn about the differences between the offline and online experience and considerations for use.
products:
  - Field Service
release: "264"
---
# Recommendations and Considerations

Before you set up and use the Field Service mobile app, learn about the differences between the offline and online experience and considerations for use.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">The Field Service core features, managed package, and mobile app are available in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">To access the Field Service mobile app, users need the Field Service Mobile user license.</td></tr></tbody></table>

## Recommendations

Understanding the differences between offline and online experiences is crucial, as certain features require online access to function correctly. These differences are detailed in the Considerations and Limitations section of the [Mobile and Offline Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.mobile_offline.meta/mobile_offline/intro.htm), which is essential reading for success when working with Lightning web components. We recommend developing your components while online and thoroughly testing their behavior in online and offline scenarios. For field testing, limit participation to features or users who are aware of the limitations of early access software to avoid compromising your business operations.

## General Considerations

- The Lightning Web Components framework includes a wide range of built-in components, a number of modules that enable features, and a range of wire adapters for data access. The implementation currently available in the Field Service mobile app supports a subset of these features. See additional details in the [Mobile Offline Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.mobile_offline.meta/mobile_offline/intro.htm) and the [Field Service Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.field_service_dev.meta/field_service_dev/fsl_dev_mobile_intro.htm).
- Field Service offline-specific features support only Lightning web components. Aura components and Visualforce aren’t supported.
- Field Service offline-specific features rely on platform-native implementations that are only available in an offline-enabled mobile app, such as Salesforce Field Service. They don’t work in a web browser, whether on a mobile device or a desktop.
- Some settings don’t affect offline use but can affect data usage.
    - Record data cache time: This setting controls how long cached data is valid. After this cache time expires, the app checks for updates on the next sync or when the record is accessed. Setting the cache time to a low value can lead to excessive network usage and decreased performance. To ensure that your data cache remains up to date, sync data frequently, especially if you work offline often.
    - Schedule update frequency time: This setting controls how frequently the user’s schedule is checked for updates. Consider using the highest value to reduce data usage. Additionally, schedule updates can be triggered from push notifications to further reduce data usage. If a large volume of data exists, priming can take a while from the initial app launch or after a user logs on to the app.

## Offline Considerations

- The Field Service mobile app and LWCs don’t have a reliable way to detect online or offline status, as connectivity can change frequently and mobile signals are often unreliable. Our goal is to make sure that LWCs function offline first, treating offline use as a normal condition, not a failure. We recommend designing components with this consideration in mind.
- The Field Service mobile app automatically preloads (primes) data for offline use. You can customize your priming strategy with Briefcase Builder by creating briefcase definitions tailored to your users’ needs.
- The app also primes essential metadata. For example, custom object and field definitions, page layouts, quick actions, flow metadata, and other Salesforce metadata, including the necessary LWC code for offline apps. While the app doesn’t have specific knowledge of your custom LWC features, it analyzes and loads relevant objects, layouts, and components. To improve this process and boost performance, follow the Mobile and Offline Developer Guide.
- During priming, you can use your device for other tasks, but download start times vary: Android devices download records immediately, while iOS devices sometimes download records with a delay.
- When the Field Service mobile app is running in the background, there is a difference in how Service Appointment notifications are handled between Android and iOS. On Android, the updated notification is automatically primed. On iOS, the mobile worker needs to tap the notification to prime it.