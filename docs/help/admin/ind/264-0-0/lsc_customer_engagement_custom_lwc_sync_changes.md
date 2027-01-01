---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8ee366748f0ab3b7ef573086e7e25cadc4674f0a0e06db0c295816db274ebd5f
title: Sync Changes to the Mobile App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_customer_engagement_custom_lwc_sync_changes.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_customer_engagement_custom_lwc_sync_changes.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5f9ebbca081fe7e5715ee0ef605bb690f6cb0b968f292b473d9347dc55045c65
description: Sync your latest changes to the Life Sciences Cloud mobile app by generating a metadata cache.
products:
  - Life Sciences
release: "264"
---
# Sync Changes to the Mobile App

Sync your latest changes to the Life Sciences Cloud mobile app by generating a metadata cache.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

LWC quick actions run as web components embedded in the app and communicate directly with the Salesforce server, much like using Salesforce in a browser. When offline mode is off, data saved through an LWC quick action doesn't pass through the app's local database, so the app isn't aware of the change until the next sync pulls it down from the server. When offline mode is on, LWC components can resolve requests from the local database. See [LSC Apps Offline Support](https://help.salesforce.com/s/articleView?id=ind.lsc_custom_lwc_apps_offline_support.htm&release=264.0.0&type=5 "With LSC Apps offline support, your custom Lightning Web Components (LWCs) resolve data requests from the device's local database when the device is offline.").

The type of Lightning web component (LWC) change determines whether to regenerate the metadata cache:

- **New LWC:** When you add a new LWC to a Lightning page or configure it as a quick action, regenerate the metadata cache. The mobile app downloads the updated metadata to recognize the new component.
- **Updated LWC:** When you update an existing LWC with a new version or code changes, regenerating the metadata cache isn't required. However, to see the updated version of the component in the mobile app, instruct your users to force-quit and reopen the mobile app.

For instructions on how to generate the metadata cache, see [Generate Metadata Cache](https://help.salesforce.com/s/articleView?id=ind.lsc_mobile_app_setup_generate_metadata_cache.htm&type=5&language=en_US).