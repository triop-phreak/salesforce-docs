---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 303a47b6cf844efd55a4a2278c63eac78912737db3429160ac9d7539b891183f
title: Mobile Offline
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/salesforce_app_plus_offline.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.salesforce_app_plus_offline.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 653cb229a11ef29890816ccac2194ea307b4308746eb19e7b651e60b5d678ef2
description: With Mobile Offline, users can do their jobs with the Salesforce Mobile app from anywhere, even when there's poor or even no network connectivity. Offline mode lets users create, edit, and delete records while their mobile devices are disconnected from the internet. When their mobile devices return online, the Salesforce Mobile app automatically syncs those changes to Salesforce and notifies users if there are conflicts that must be resolved.
products:
  - Mobile App
  - Cross Cloud
release: "264"
---
# Mobile Offline

With Mobile Offline, users can do their jobs with the Salesforce Mobile app from anywhere, even when there's poor or even no network connectivity. Offline mode lets users create, edit, and delete records while their mobile devices are disconnected from the internet. When their mobile devices return online, the Salesforce Mobile app automatically syncs those changes to Salesforce and notifies users if there are conflicts that must be resolved.

### Required Editions

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_app_plus-264-0-0-production-enus/56a60db7-3887-475b-9234-c615bc2555e6/images/icon_important.png)

Important Offline capabilities are no longer available with new Salesforce Mobile App Plus contracts as of July 31, 2026. If you currently use offline capabilities, you can continue using and renewing them with your contract.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Setup for Mobile Offline available in: Lightning Experience</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d928e55">User Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d928e55 ">To use Mobile Offline</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d928e55 ">Mobile Offline for Salesforce Mobile App Plus</td>

        </tr>
      </tbody>
    </table>

Mobile Offline is an advanced runtime environment for Lightning web components. Available only for mobile devices, it replaces the standard Lightning components runtime and augments it with features designed specifically for mobile and offline use.

With the power of Lightning Web Components (LWC), you can create custom apps and experiences that tailor the Salesforce Mobile App to your specific business needs. LWC represents the best of the Salesforce platform, bringing modern web standards in performant, modular components that are easy to create. The goal of Mobile Offline with LWC is to help you build mobile experiences that work regardless of network conditions.

- Briefcase Builder lets you define advanced data priming strategies, customized for the objects and records that your users need access to while offline.
- A new priming engine preloads records when you prepare to go offline.
- A durable on-device cache exists for primed records, including changes made while offline.
- Lightning Data Service (LDS) is enhanced to work seamlessly with primed records. While online, LDS uses the cache as a performance enhancer. While offline, LDS allows transparent access to existing, changed, and even new records.

- **[Get Started With Mobile Offline](https://help.salesforce.com/s/articleView?id=xcloud.salesforce_app_plus_offline_get_started.htm&release=264.0.0&type=5)**  
    Learn where in the Salesforce Mobile App you can use LWCs, how to use Briefcase Builder to ensure records are available offline, and get to coding.
- **[Recommendations, Limitations, and Considerations](https://help.salesforce.com/s/articleView?id=xcloud.salesforce_app_plus_offline_recommendations.htm&release=264.0.0&type=5)**  
    Before you set up and use Mobile Offline, learn about the differences between the offline and online experience and considerations for use.

#### See Also

- [_Mobile Offline Developer Guide_: Offline App Development with Lightning Web Components and LWC Offline](https://developer.salesforce.com/docs/atlas.en-us.244.0.mobile_offline.meta/mobile_offline/intro.htm)
- [_Mobile Offline Developer Guide_: Development Tools and Processes](https://developer.salesforce.com/docs/atlas.en-us.244.0.mobile_offline.meta/mobile_offline/dx.htm)
- [_Trailhead_: Build Lightning Web Components](https://trailhead.salesforce.com/content/learn/trails/build-lightning-web-components)
- [_Trailhead_: Offline Briefcase](https://trailhead.salesforce.com/content/learn/modules/offline-briefcase)
- [_Salesforce Help_: Briefcase Builder](https://help.salesforce.com/s/articleView?id=xcloud.briefcase_builder_overview.htm&type=5&language=en_US)
- [_GitHub_: Offline App Developer Starter Kit](https://github.com/salesforce/offline-app-developer-starter-kit)