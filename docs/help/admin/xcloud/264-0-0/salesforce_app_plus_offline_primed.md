---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 10124094c2304037b58b4d48bfa92245e5c348f21b6f13faeb3a4cc4b7e4e338
title: Data That Is Primed
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/salesforce_app_plus_offline_primed.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.salesforce_app_plus_offline_primed.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3395b0770d94af205ce95eb8858794033206e35e7f4dc75803f1a29bd6b8b7a8
description: Each user’s Briefcase-driven record data, and the LWCs associated with quick actions for these records, are primed, or preloaded, in preparation for going offline.
products:
  - Mobile App
  - Cross Cloud
release: "264"
---
# Data That Is Primed

Each user’s Briefcase-driven record data, and the LWCs associated with quick actions for these records, are primed, or preloaded, in preparation for going offline.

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
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d6182e55">User Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d6182e55 ">To use Mobile Offline</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d6182e55 ">Mobile Offline for Salesforce Mobile App Plus</td>

        </tr>
      </tbody>
    </table>

Mobile Offline makes your data and customized experiences your users need to do their jobs always available, whether their devices are online, have a spotty connection, or are offline. Understanding what data is primed helps you ensure your users can keep working.

When Mobile Offline primes:

- It fetches the set of record IDs in the user’s Briefcase at that time, as configured by the admin. See Briefcase Builder documentation for details. Briefcase priming doesn’t download record data, just the set of record IDs to be used for further priming operations.
- The record IDs are grouped by object: Account, Contact, Service Appointment, custom objects, and so on.
- For each Object, the object-specific LWC quick actions that are configured in the org are fetched.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_app_plus-264-0-0-production-enus/56a60db7-3887-475b-9234-c615bc2555e6/images/icon_note.png)
    
    Note Object-specific quick actions are defined by creating a metadata file for each action in the quickActions folder. You can find examples in the [quickActions folder](https://github.com/salesforce/offline-app-developer-starter-kit/tree/main/force-app/main/default/quickActions) of the Starter Kit. Ensure each action has `<type>LightningWebComponent</type>` and set `<lightningWebComponent>__LWC_NAME__</lightningWebComponent>` corresponding to a Lightning web component in the [lwc folder](https://github.com/salesforce/offline-app-developer-starter-kit/tree/main/force-app/main/default/lwc).
- In addition to priming the quick action definitions and the associated LWCs, Mobile Offline uses the Komaci static analyzer to determine and prime dependencies, such as other LWCs or JavaScript modules statically imported by them. The full set of components, modules, and other artifacts comprises the custom metadata that drives your LWC-driven UI.
- Relevant data is primed. Each valid combination of quick action + record ID in the Briefcase has its LWC hierarchy recursively traversed, and all `@wire` data annotations are fulfilled.
- If you want to prime Apex calls, read the [offline Apex documentation](https://developer.salesforce.com/docs/atlas.en-us.mobile_offline.meta/mobile_offline/apex.htm) carefully for caveats.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_app_plus-264-0-0-production-enus/56a60db7-3887-475b-9234-c615bc2555e6/images/icon_note.png)
    
    Note To prime Apex methods, annotate them with `@AuraEnabled(cacheable=true)`. Data primed via Apex can’t respond to draft changes on the device while it’s offline.
- Home tab cards that have data requirements are primed.