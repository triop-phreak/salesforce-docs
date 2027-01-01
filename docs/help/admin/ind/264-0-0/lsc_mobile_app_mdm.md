---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0eec616b944deeb70a33ad0cd9c8927df10a43ac3b0211034048ede3ecfd4f5e
title: Mobile Device Management with the Life Sciences Cloud Mobile App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_mobile_app_mdm.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_mobile_app_mdm.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9a830adb03d3ad21bd4ebd42ef0717312a0f09e2e3fc2756aab91815049745db
description: The Life Sciences Cloud mobile app supports Mobile Device Management (MDM) through the Salesforce Mobile SDK's managed app configuration. When you manage the app with MDM, field users don't download or update the app from the public Apple App Store. Instead, you control whether field users get the app and its updates from your enterprise app store or whether the MDM provider delivers updates directly to their devices.
products:
  - Life Sciences
release: "264"
---
# Mobile Device Management with the Life Sciences Cloud Mobile App

The Life Sciences Cloud mobile app supports Mobile Device Management (MDM) through the Salesforce Mobile SDK's managed app configuration. When you manage the app with MDM, field users don't download or update the app from the public Apple App Store. Instead, you control whether field users get the app and its updates from your enterprise app store or whether the MDM provider delivers updates directly to their devices.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_important.png)

Important Test your MDM configuration with a small group of field users before you roll it out to your full organization.

## MDM Setup with the Salesforce Mobile SDK

The Life Sciences Cloud mobile app is built on the Salesforce Mobile SDK, so it supports the same MDM framework as other Salesforce mobile apps. To set up MDM for your org, including certificate-based authentication and automatic custom host provisioning, see [Mobile Device Management (MDM)](https://help.salesforce.com/s/articleView?id=xcloud.mobile_security_mdm.htm&language=en_US).

## App Updates with MDM

After your MDM setup is in place, your MDM provider pushes a managed app configuration to the Life Sciences Cloud mobile app on each managed iPad. The Life Sciences Cloud mobile app reads specific keys from that configuration to control how field users get app updates.

If you set an enterprise app store URL, the app redirects field users to your enterprise app store to get the update. If you don't set an enterprise app store URL, your MDM provider delivers app updates directly to your users' devices.

By default, the Life Sciences Cloud mobile app directs field users to the Apple App Store to get app updates. On devices managed with MDM, access to the public App Store is often restricted, so this redirect can fail.

## Managed App Configuration Keys

To manage app updates for the Life Sciences Cloud mobile app through your MDM configuration, set up key-value pair assignments through your MDM provider. These keys are supported.

   
| Key | Type | Required | Description |
| --- | --- | --- | --- |
| `AFLS_MDMEnabled` | Boolean | Required | If true, MDM manages the app, including app updates. |
| `AFLS_MDMAppStoreURL` | String | Optional | The URL of your enterprise app store. When set, the app redirects field users to this location to get app updates. |

## Sample Managed App Configuration

One method of setting key-value pair assignments is through an XML property list, or plist. The plist contains the key-value pair assignments that an MDM provider sends to the mobile app to enforce update configurations.

This sample plist turns on MDM handling and sets an enterprise app store URL.

```markup
<plist>
<dict>
    <key>AFLS_MDMEnabled</key>
    <true/>
    <key>AFLS_MDMAppStoreURL</key>
    <string>https://apps.example.com/catalog</string>
</dict>
</plist>
```