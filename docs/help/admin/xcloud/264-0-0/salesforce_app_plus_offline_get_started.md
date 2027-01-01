---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 766afe8d84809398c8ff4a687afb7a1cbc35b3c04a10a6495f32b292c7c9fc64
title: Get Started With Mobile Offline
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/salesforce_app_plus_offline_get_started.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.salesforce_app_plus_offline_get_started.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 630127943e24383d11f81135f9b1c87eb73219fa40f980adda1538aba92658b9
description: Learn where in the Salesforce Mobile App you can use LWCs, how to use Briefcase Builder to ensure records are available offline, and get to coding.
products:
  - Mobile App
  - Cross Cloud
release: "264"
---
# Get Started With Mobile Offline

Learn where in the Salesforce Mobile App you can use LWCs, how to use Briefcase Builder to ensure records are available offline, and get to coding.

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
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d1920e55">User Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d1920e55 ">To use Mobile Offline</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d1920e55 ">Mobile Offline for Salesforce Mobile App Plus</td>

        </tr>
      </tbody>
    </table>

Review the [Mobile Offline Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.mobile_offline.meta/mobile_offline/), paying particular attention to the considerations. This guide provides more details about developing and using Lightning web components while offline. It also covers current product limitations in more detail.

If your development team isn’t familiar with Lightning web components, the [Build Lightning Web Components](https://trailhead.salesforce.com/content/learn/trails/build-lightning-web-components) trail on Trailhead is a great place to start. We’ve provided guidance for other learning resources in the developer guide.

- **[Briefcase Building](https://help.salesforce.com/s/articleView?id=xcloud.salesforce_app_plus_offline_briefcase.htm&release=264.0.0&type=5)**  
    Briefcase Builder is how you choose which records are available offline for your users. It's important to think about your users and which records they need access to while offline.
- **[Offline Behaviors](https://help.salesforce.com/s/articleView?id=xcloud.salesforce_app_plus_offline_behavior.htm&release=264.0.0&type=5)**  
    Learn what data is primed for offline use, what data can’t be primed, and how draft, how to create drafts, and how drafts are synced once online.
- **[Where To Use Lightning Web Components](https://help.salesforce.com/s/articleView?id=xcloud.salesforce_app_plus_offline_lwc_usage.htm&release=264.0.0&type=5)**  
    Learn where in the Salesforce Mobile App you can use standard and custom objects and Lightning global quick actions.
- **[Set Up Your Development Environment](https://help.salesforce.com/s/articleView?id=xcloud.salesforce_app_plus_offline_dev_env.htm&release=264.0.0&type=5)**  
    Once your org is enabled and you’ve successfully configured the necessary briefcases for your org and users, you can set up your development environment and test that everything is working.
- **[Start Coding](https://help.salesforce.com/s/articleView?id=xcloud.salesforce_app_plus_offline_code.htm&release=264.0.0&type=5)**  
    With your briefcases and development environment set up and verified, you’re ready for real code.
- **[Customization of the Landing Page](https://help.salesforce.com/s/articleView?id=xcloud.salesforce_app_plus_offline_landing_page.htm&release=264.0.0&type=5)**  
    The Landing Page is the Mobile Offline home page for the Salesforce Mobile App. When a user logs into the Salesforce Mobile App offline experience, the landing page is the first thing they see. This page is intended to give access to the users most important records and allow them to quickly and easily take relevant actions.