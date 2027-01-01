---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 93d3ee3ed5ae9e99e99872b4c99e057f4d231f7402a317c7e5f89d266f564b4f
title: Manage Offline Events for Point of Sale Registers
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_cms_settings_create_offline_event.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_cms_settings_create_offline_event.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a6502224ebecb841465b36f797f2cced1cdad3ce1a9fc978624c2935ce7d248e
description: Create an offline event in Point of Sale CMS to force registers into offline mode or end an active event early when network issues resolve.
products:
  - Commerce
release: "264"
---
# Manage Offline Events for Point of Sale Registers

Create an offline event in Point of Sale CMS to force registers into offline mode or end an active event early when network issues resolve.

1. Create an offline event.
    
    1. In CMS, go to **Store Management** | **Offline Event Management**.
    2. Click **Create New Offline Event**.
    3. Enter a name for the event.
    4. Select the scope:
        
        - All stores: Applies the offline event to all stores in your organization.
        - Selected stores: Select specific stores from the list.
    5. Enter the date and time when the offline status expires and registers automatically recover.
    6. Select your time zone.
    7. (Optional) Enter a custom message to show on POS devices during the offline event. Use this message to inform store associates about the situation and expected duration.
    8. Click **Publish Event**.
    
    ![Create offline event configuration screen](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_createoffline_event.png)
2. End an offline event early.
    
    1. In the Active Offline Event section, click **End and Recover Now**.
    2. Review the recovery confirmation. The event ends immediately and sends recovery signals to all affected registers. Recovery takes approximately 5–15 minutes.
    3. Click **Yes, Recover Now**.
    
    ![End offline event recovery confirmation dialog](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_endoffline_event.png)

The selected registers switch to offline mode immediately. When the scheduled recovery time arrives, or when you manually end the event, registers automatically return to online mode.