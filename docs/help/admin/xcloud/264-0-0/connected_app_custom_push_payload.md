---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e4a3079ad05486d8fe76fe550a13c42bd944deb689fbe3a65d78cfeaea7acb09
title: Notification Builder Platform Push Payloads
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/connected_app_custom_push_payload.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.connected_app_custom_push_payload.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 29a14cd54a14eafdd2b945ffdd007b94a66a3ab059969a5ec9435b180c1b87c4
description: Learn about how we handle push payload content for custom notifications.
products:
  - Security
  - Cross Cloud
release: "264"
---
# Notification Builder Platform Push Payloads

Learn about how we handle push payload content for custom notifications.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Connected Apps can be created in: <strong>Group</strong>, <strong>Essentials</strong>, <strong>Professional</strong>,
              <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong>
              Editions
            </p>
            <p style="margin-bottom:0;">Connected Apps can be installed in: <strong>All</strong> Editions</p>
          </td>

        </tr>
      </tbody>
    </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-identity-264-0-0-production-enus/e482eaae-1241-4ec4-8fc8-e2d93fe39892/images/icon_note.png)

Note Connected apps creation is restricted as of Spring ‘26. You can continue to use existing connected apps during and after Spring ‘26. However, we recommend using [external client apps](https://help.salesforce.com/s/articleView?id=xcloud.external_client_apps.htm&language=en_US) instead. If you must continue creating connected apps, contact Salesforce Support.

See [New connected apps can no longer be created in Spring ‘26](https://help.salesforce.com/s/articleView?id=005228017&type=1&language=en_US) for more details.

Notification Builder Platform provides mobile push notifications for iOS apps through the Apple Push Notification Service (APNs) and for Android apps through the Firebase Cloud Messaging (FCM).

Push payloads are sent with encrypted content when the mobile app supplies an RSA public encryption key upon push registration with the Salesforce push notification service. When a payload is sent from a customer org to a user’s device, the mobile app processes and decrypts the payload. For more details about key registration and payload decryption, see the [Mobile SDK Development Guide](https://developer.salesforce.com/docs/atlas.en-us.mobile_sdk.meta/mobile_sdk/intro.htm).

Push payloads are sent with unencrypted content if the mobile app doesn’t provide an encryption key.

- **[iOS Custom Push Payload Content](https://help.salesforce.com/s/articleView?id=xcloud.connected_app_custom_push_payload_ios.htm&release=264.0.0&type=5)**  
    Use these keys and values to create custom iOS push notifications for your connected app.
- **[Android Custom Push Payload Content](https://help.salesforce.com/s/articleView?id=xcloud.connected_app_custom_push_payload_android.htm&release=264.0.0&type=5)**  
    Use these keys and values to create custom Android push notifications for your connected app.