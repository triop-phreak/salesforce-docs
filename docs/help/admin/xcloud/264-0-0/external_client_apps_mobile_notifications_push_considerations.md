---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8876644f38183bec7ea1eeb0225574cbf8a2a25bcf9457e8bbb113dacf7f2e16
title: Considerations for Packaged External Client Apps with the Mobile, Notification, or Push Notification Plugin
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/external_client_apps_mobile_notifications_push_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.external_client_apps_mobile_notifications_push_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dbfda4afb70c32d5a37bb142c0c5169fbcb5ba4922200c1275210367bae6f125
description: Learn the considerations for an external client app configured with the mobile, push notification, or notification plugin.
products:
  - Security
  - Cross Cloud
release: "264"
---
# Considerations for Packaged External Client Apps with the Mobile, Notification, or Push Notification Plugin

Learn the considerations for an external client app configured with the mobile, push notification, or notification plugin.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Professional, Performance, Unlimited, and Developer Editions</td></tr></tbody></table>

If you installed an external client app with a managed package, note these considerations.

- If you installed an external client app without the mobile plugin enabled, you can’t enable the mobile plugin after creation.
- If you installed an external client app without the notification plugin enabled, you can’t enable the notification plugin after creation. Without the notification plugin enabled, you can’t subscribe the mobile app to custom notification types.