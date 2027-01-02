---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 60adbd31ef7d3484b33602ec8ad3c57109c5e5af542a3576815b0b34cfe08663
title: NotificationTypeConfig
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v68.0/meta-types/metadata-notificationtypeconfig.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-notificationtypeconfig.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1a92079c2ac545655b1436915bdc70c41c3a4a751d1ecf4d6e95478f135e162b
products:
  - Salesforce Platform
---
# NotificationTypeConfig

Represents the metadata associated with org-level notification settings for standard and custom notification types.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

NotificationTypeConfig components have the suffix `.config` and are stored in the `notificationTypeConfig` folder.

## Version

Introduced in API version 48.0.

## Fields

### notificationTypeSettings

- **Type:** [NotificationTypeSettings[]](#notificationtypesettings-type)
- **Required:** No
- **Description:** An array of delivery settings for an org’s notification types.

## AppSettings Type

Represents the settings for the connected apps supported for a notification type.

### Fields

#### appType

- **Type:** ConnectedAppType (enumeration of type string)
- **Required:** No

#### connectedAppName

- **Type:** string
- **Required:** Yes
- **Description:** Required. Specifies the API name of a connected app. If a connected app is installed with a managed package, it includes the namespace prefix.

Retrieve NotificationTypeConfig to see the API names of the connected apps supported for a notification type.

#### enabled

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether a connected app is enabled (`true`) or not (`false`) for the notification type.

### Additional Information

**note:** If an Enhanced Connected App (ECA) and a Connected App (CA) share the same name, or if the CA has been migrated to an ECA, only the ECA is returned when you retrieve NotificationTypeConfig.

- The CA settings aren't applied when you deploy the retrieved settings to a new org and the CA and ECA share the same name.
- In existing orgs, app settings for CAs that share a name with an ECA or have been migrated to an ECA can't be changed via the Metadata API. To change these app settings, use the UI.

## NotificationChannels Type

Represents the settings for the delivery channels for a notification type.

### Fields

#### desktopEnabled

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether desktop notifications are enabled (`true`) or not (`false`).

#### mobileEnabled

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether mobile notifications are enabled (`true`) or not (`false`).

#### slackEnabled

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether Slack notifications are enabled (`true`) or not (`false`).

## NotificationTypeSettings Type

Represents the delivery settings for a standard or custom notification type.

### Fields

#### appSettings

- **Type:** [AppSettings[]](#appsettings-type)
- **Required:** No
- **Description:** An array of settings for the connected apps supported for a notification type.

#### notificationChannels

- **Type:** [NotificationChannels](#notificationchannels-type)
- **Required:** No
- **Description:** Defines the delivery channels for a notification type.

#### notificationType

- **Type:** string
- **Required:** Yes
- **Description:** Required. Specifies a notification type’s API name.

For standard notification types, this is the predefined API name of the standard notification type. For custom notification types, this is the API name of the custom notification type. If a custom notification type was installed with a managed package, it includes the namespace prefix.

Retrieve NotificationTypeConfig to see the API names of the notification types available in your org.

## Declarative Metadata Sample Definition

The following is an example of a NotificationTypeConfig component.

```
<NotificationTypeConfig xmlns="http://soap.sforce.com/2006/04/metadata">
    <notificationTypeSettings>
        <notificationType>chatter_mention</notificationType>
        <notificationChannels>
            <desktopEnabled>false</desktopEnabled>
            <mobileEnabled>true</mobileEnabled>
        </notificationChannels>
        <appSettings>
            <connectedAppName>Datawatch</connectedAppName>
            <enabled>false</enabled>
        </appSettings>
            <appSettings>
            <connectedAppName>package2__ConnectedApp2</connectedAppName>
            <enabled>true</enabled>
        </appSettings>
    </notificationTypeSettings>
   <notificationTypeSettings>
        <notificationType>namespace__Custom_Notification</notificationType>
        <notificationChannels>
            <desktopEnabled>true</desktopEnabled>
            <mobileEnabled>true</mobileEnabled>
        </notificationChannels>
        <appSettings>
            <connectedAppName>namespace__Connected_App</connectedAppName>
            <enabled>false</enabled>
        </appSettings>
        <appSettings>
            <connectedAppName>namespace2__ConnectedApp2</connectedAppName>
            <enabled>true</enabled>
        </appSettings>
    </notificationTypeSettings>
</NotificationTypeConfig>
```

The following is an example of a package manifest used to retrieve all the available notification settings for an organization, by using a wildcard:

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>*</members>
        <name>NotificationTypeConfig</name>
    </types>
    <version>48.0</version>
</Package>
```

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

