---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9ceade12316d39edc4f7229ca5be25bf7afb1f7fb18df66af6621bd1ab83b824
title: ExtlClntAppNotificationSettings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v68.0/meta-types/metadata-extlclntappnotificationsettings.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-extlclntappnotificationsettings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ae25e390cf545f4884d697193ff4e8e7063f21f4494a66419f6313c6b93061d6
products:
  - Salesforce Platform
---
# ExtlClntAppNotificationSettings

Represents an external client app’s notification subscriptions for mobile.

**note:** The ExtlClntAppNotificationSettings metadata type is a pilot or beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/agreements/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this pilot or beta service is at the Customer's sole discretion.

The ExtlClntAppNotificationSettings metadata type requires the OAuth plugin for External Client Apps. See [OAuth Plugin Enablement with Metadata API](https://help.salesforce.com/s/articleView?id=xcloud.meta_enable_oauth_plugin.htm&type=5) in Salesforce Help.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

ExtlClntAppNotificationSettings components have the suffix `.ecaNotifications` and are stored in the `extlClntAppNotifSettings` folder.

## Version

Introduced in API version 64.0.

## Special Access Rules

There are no additional access requirements that are specific to this type.

## Fields

### externalClientApplication

- **Type:** string
- **Required:** Yes
- **Description:** Required. The name of the associated external client app.

### label

- **Type:** string
- **Required:** No
- **Description:** Label for the external client app’s notification settings configuration.

### notificationTypes

- **Type:** [ExtlClntAppNotificationType[]](#extlclntappnotificationtype-type)
- **Required:** No
- **Description:** A list of notification types the external client app is subscribed to. Only notifications of these types are returned to the associated external client app via API or sent as push notifications.

## ExtlClntAppNotificationType Type

Represents a notification type that an external client app is subscribed to. Only custom notification types enabled for the mobile delivery channel are supported.

**note:** You can use Notification Builder in Setup to configure a notification type for the mobile delivery channel. See [Manage Notification Delivery Settings](https://help.salesforce.com/s/articleView?id=platform.notif_builder_delivery_settings.htm&type=5) in Salesforce Help.

**note:** You can use Notification Builder in Setup to configure a notification type for the mobile delivery channel. See Manage Notification Delivery Settings in Salesforce Help.

### Fields

#### notificationType

- **Type:** string
- **Required:** Yes
- **Description:** Required. The API name of the notification type.

#### pushByDefault

- **Type:** boolean
- **Required:** No
- **Description:** Required. Indicates whether the notification type is sent as a push notification on mobile devices.

To send a notification type as a push notification, you must also configure the ExtlClntAppPushSettings metadata type.

