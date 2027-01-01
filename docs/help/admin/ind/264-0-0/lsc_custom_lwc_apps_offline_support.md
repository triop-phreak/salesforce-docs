---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7784b3b73fc7d0dc010008072f96485a7e465a0bb259a6eb150561686b4df99e
title: LSC Apps Offline Support
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_custom_lwc_apps_offline_support.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_custom_lwc_apps_offline_support.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 890e241cdc9588fab2573fdbf5203f938924f3515af5580f9af3dabf856690c4
description: With LSC Apps offline support, your custom Lightning Web Components (LWCs) resolve data requests from the device's local database when the device is offline.
products:
  - Life Sciences
release: "264"
---
# LSC Apps Offline Support

With LSC Apps offline support, your custom Lightning Web Components (LWCs) resolve data requests from the device's local database when the device is offline.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

## How Offline Support Works

The Lightning Mobile Runtime (LMR) module hosts LWC components inside the Life Sciences Cloud mobile app. By default, all UI-API requests from LWC wire adapters flow to the Salesforce server over the network. When offline support is on, an offline subsystem adds a local interception layer that resolves UI-API requests directly from the device's local SQLite database.

When a wire adapter makes a request, the offline subsystem follows this order:

- The offline subsystem checks whether a registered handler can serve the request locally.
- If a handler matches, the offline subsystem returns a response from the local SQLite database without a network call.
- If no handler matches and the device is online, the request falls through to the normal network path.
- If no handler matches and the device is offline, the adapter returns an error.

With offline support, your LWCs use the same local data as the rest of the app. Write operations (create, update, and delete) persist changes to the local database and generate temporary IDs in the format `EntityName-UUID`. These changes sync to Salesforce when the device reconnects to the network.

## LWC Bundle Priming

The Life Sciences Cloud mobile app automatically delivers LSC App bundles to devices during sync. Field reps can open offline-enabled apps immediately, even if they haven't opened the app while connected.

Bundle priming is automatic and based on component naming conventions. During each sync, the app identifies and downloads:

- Components with the `lscMobileInline_` prefix for inline placements
- Components with the `lscMobileQuickAction_` prefix for quick actions

No additional admin configuration is needed after you turn on offline support. Priming sometimes finishes after the sync ends. If the app hasn't primed a component, open it while online to prime it manually. The component is then available offline the next time a rep opens it.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note If a bundle isn't present on the device when a field rep opens an LSC App offline, the component doesn't load and appears blank. To make bundles available offline, complete at least one sync while connected after you turn on offline support.

- **[Turn On LSC Apps Offline Support](https://help.salesforce.com/s/articleView?id=ind.lsc_custom_lwc_apps_enable_offline_support.htm&release=264.0.0&type=5)**  
    Turn on offline support so reps can use your custom Life Sciences Cloud (LSC) Apps without a network connection.
- **[Supported and Unsupported LWC Adapters for Offline Use](https://help.salesforce.com/s/articleView?id=ind.lsc_custom_lwc_apps_offline_adapters.htm&release=264.0.0&type=5)**  
    Review which Lightning Data Service (LDS) wire adapters support offline data resolution in the Life Sciences Cloud mobile app. Use this information to design your Lightning web components (LWCs) for offline use.

#### See Also

- [Synchronizing Offline Responses](https://help.salesforce.com/s/articleView?id=ind.lsc_surveys_sync_offline_responses.htm&type=5&language=en_US)
- [Mobile and Offline Event Execution](https://help.salesforce.com/s/articleView?id=ind.lsc_manage_events_mobile_and_offline_execution.htm&type=5&language=en_US)
- [Mobile App Configuration for Remote Engagement](https://help.salesforce.com/s/articleView?id=ind.lsc_remote_engagement_dbschema_metadata.htm&type=5&language=en_US)