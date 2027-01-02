---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b7294a6048dcb2ba26c9b7d184e94ebb3f3506c2da9923c2a1bf88f1b1a4b54b
title: EmbeddedServiceMenuSettings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-embeddedservicemenusettings.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-embeddedservicemenusettings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f945e0c7e95421b3cf379fd86300af7a59a77657ebfe9de509341583cb502d01
products:
  - Salesforce Platform
---

# EmbeddedServiceMenuSettings

Represents a setup node for creating a channel menu deployment. Channel menus list the ways in which customers can contact your business.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

EmbeddedServiceMenuSettings components are stored in the `developer_name.EmbeddedServiceMenuSettings` folder.

## Version

Introduced in API version 47.0.

## Fields

### branding

- **Type:** string
- **Required:** No
- **Description:** The developer name of the associated BrandingSet.

### embeddedServiceCustomizations

- **Type:** [EmbeddedServiceCustomization[]](#embeddedservicecustomization-type)
- **Required:** No
- **Introduced:** API version 50.0
- **Description:** The customizations used in this Embedded Service deployment. Each customization is associated with a static resource.

### embeddedServiceCustomLabels

- **Type:** [EmbeddedServiceCustomLabel[]](#embeddedservicecustomlabel-type)
- **Required:** No
- **Description:** Represents a customized label that appears in the embedded component for a particular channel menu deployment.

### embeddedServiceMenuItems

- **Type:** [EmbeddedServiceMenuItem[]](#embeddedservicemenuitem-type)
- **Required:** No
- **Description:** Represents a channel menu item that lists a way in which customers can contact your business.

### isEnabled

- **Type:** boolean
- **Required:** No
- **Description:** If `true` (default), the deployment is enabled. If `false`, the deployment is disabled.

### masterLabel

- **Type:** string
- **Required:** No
- **Description:** Required. The name of the channel menu deployment.

### site

- **Type:** string
- **Required:** No
- **Description:** Required. The name of the Experience site or website connected to this channel menu deployment.

## EmbeddedServiceCustomization Type

Returns the customization associated with the Embedded Service feature.

### Version

Introduced in API version 50.0.

### Fields

#### customizationName

- **Type:** string
- **Required:** Yes
- **Description:** Required. The name of the customization applied to the embedded service. This name can contain only underscores and alphanumeric characters and must be unique in an EmbeddedServiceConfig setup. It must begin with a letter, not include spaces, not end with an underscore, and not contain two consecutive underscores.

#### description

- **Type:** string
- **Required:** No
- **Description:** A description of the customization.

#### embeddedServiceResources

- **Type:** [EmbeddedServiceResource[]](#embeddedserviceresource-type)
- **Required:** No
- **Description:** Required. The reference to the static resource that contains the javascript file of the customization.

## EmbeddedServiceCustomLabel Type

Represents the custom labels used in your channel menu deployment.

### Fields

#### customLabel

- **Type:** string
- **Required:** No
- **Description:** The customized label that appears in the channel menu.

#### feature

- **Type:** EmbeddedServiceFeature (enumeration of type string)
- **Required:** No
- **Description:** The feature using the custom label. For channel menu deployments, the value is `ChannelMenu`.

#### labelKey

- **Type:** EmbeddedServiceLabelKey (enumeration of type string)
- **Required:** No
- **Description:** The type of label for this embedded component. The value corresponds to the label within a label group (substate of chat state or page type).

## EmbeddedServiceMenuItem Type

Represents an item in a channel menu.

### Fields

#### channel

- **Type:** string
- **Required:** No
- **Description:** The ID of the channel type. If `channelType` is `Phone` or `CustomURL`, this field is `null`.

#### channelType

- **Type:** EmbeddedServiceChannelType (enumeration of type string)
- **Required:** No
- **Description:** The type of communication channel. Values are:
- **Possible values:**
  - **EmbeddedMessaging**
  - **EmbeddedServiceConfig**
  - **MessagingChannel**
  - **Phone**
  - **CustomURL**

#### customUrl

- **Type:** string
- **Required:** No
- **Description:** A custom URL that appears in the menu. The `shouldOpenUrlInSameTab` field determines where the URL opens.

#### displayOrder

- **Type:** int
- **Required:** No
- **Description:** The item’s order in the menu, such as 1 or 2.

#### embeddedServiceCustomLabels

- **Type:** [EmbeddedServiceCustomLabel[]](#embeddedservicecustomlabel-type)
- **Required:** No
- **Description:** Represents the custom labels used in your channel menu item.

#### iconUrl

- **Type:** string
- **Required:** No
- **Description:** The icon URL for the menu item. Icons can be used only for phone, SMS, custom URL, and chat menu items.

#### isDisplayedOnPageLoad

- **Type:** boolean
- **Required:** Yes
- **Introduced:** API version 49.0
- **Description:** If `true`, the menu item is displayed on page load.

#### itemName

- **Type:** string
- **Required:** Yes
- **Description:** A unique custom name for the menu item, which is visible in the user interface.

#### osOptionsHideInIOS

- **Type:** boolean
- **Required:** No
- **Description:** If `true`, the menu item is hidden in iOS.

#### osOptionsHideInLinuxOS

- **Type:** boolean
- **Required:** No
- **Description:** If `true`, the menu item is hidden in Linux operating system.

#### osOptionsHideInMacOS

- **Type:** boolean
- **Required:** No
- **Description:** If `true`, the menu item is hidden in Mac operating system.

#### osOptionsHideInOtherOS

- **Type:** boolean
- **Required:** No
- **Description:** If `true`, the menu item is hidden in any operating system other than iOS, Linux, Mac, and Windows.

#### osOptionsHideInWindowsOS

- **Type:** boolean
- **Required:** No
- **Description:** If `true`, the menu item is hidden in Windows operating system.

#### phoneNumber

- **Type:** string
- **Required:** No
- **Description:** The phone number for menu items whose `channelType` is `Phone`.

#### shouldOpenUrlInSameTab

- **Type:** boolean
- **Required:** No
- **Description:** If the menu item’s `channelType` is `CustomURL`, this field indicates whether the link opens in the same tab (`true`) or a new tab (`false`).

## EmbeddedServiceResource Type

Returns the static resource associated with the Embedded Service Chat feature customization.

### Version

Introduced in API version 50.0.

### Fields

#### resource

- **Type:** string
- **Required:** Yes
- **Description:** Required. The ID of the static resource that contains the javascript file of the customization.

#### resourceType

- **Type:** EmbeddedServiceResourceType (enumeration of type string)
- **Required:** Yes
- **Description:** Required. The embedded service feature to customize. Only the Chat feature is supported.
- **Possible values:**
  - **ChatInvitation**

## Declarative Metadata Sample Definition

The following is an example of an EmbeddedServiceMenuSettings component.

```
<?xml version="1.0" encoding="UTF-8"?>
<EmbeddedServiceMenuSettings xmlns="http://soap.sforce.com/2006/04/metadata">
    <embeddedServiceCustomLabels>
        <customLabel>CM_Container_Header_Primary_Greeting_3MsRM0000004CB5_6181150</customLabel>
        <labelKey>CM_Container_Header_Primary_Greeting</labelKey>
    </embeddedServiceCustomLabels>
    <embeddedServiceCustomLabels>
        <customLabel>CM_Container_Header_Secondary_Greeting_3MsRM0000004CB5_4637097</customLabel>
        <labelKey>CM_Container_Header_Secondary_Greeting</labelKey>
    </embeddedServiceCustomLabels>
    <embeddedServiceMenuItems>
        <channel>Chat</channel>
        <channelType>EmbeddedServiceConfig</channelType>
        <displayOrder>1</displayOrder>
        <embeddedServiceCustomLabels>
            <customLabel>CM_Container_MenuItems_WebChatUnavailable_3miRM0000004CuZ_8003848</customLabel>
            <labelKey>CM_Container_MenuItems_WebChatUnavailable</labelKey>
        </embeddedServiceCustomLabels>
        <embeddedServiceCustomLabels>
            <customLabel>CM_Container_MenuItems_WebChatAvailable_3miRM0000004CuZ_5823055</customLabel>
            <labelKey>CM_Container_MenuItems_WebChatAvailable</labelKey>
        </embeddedServiceCustomLabels>
        <itemName>Chat1</itemName>
        <osOptionsHideInIOS>false</osOptionsHideInIOS>
        <osOptionsHideInLinuxOS>true</osOptionsHideInLinuxOS>
        <osOptionsHideInMacOS>false</osOptionsHideInMacOS>
        <osOptionsHideInOtherOS>false</osOptionsHideInOtherOS>
        <osOptionsHideInWindowsOS>true</osOptionsHideInWindowsOS>
        <shouldOpenUrlInSameTab>false</shouldOpenUrlInSameTab>
    </embeddedServiceMenuItems>
    <embeddedServiceMenuItems>
        <channelType>Phone</channelType>
        <displayOrder>2</displayOrder>
        <itemName>Phone1</itemName>
        <osOptionsHideInIOS>true</osOptionsHideInIOS>
        <osOptionsHideInLinuxOS>false</osOptionsHideInLinuxOS>
        <osOptionsHideInMacOS>true</osOptionsHideInMacOS>
        <osOptionsHideInOtherOS>false</osOptionsHideInOtherOS>
        <osOptionsHideInWindowsOS>false</osOptionsHideInWindowsOS>
        <phoneNumber>1234567890</phoneNumber>
        <shouldOpenUrlInSameTab>false</shouldOpenUrlInSameTab>
    </embeddedServiceMenuItems>
    <embeddedServiceMenuItems>
        <channelType>CustomURL</channelType>
        <customUrl>https://google.com</customUrl>
        <displayOrder>3</displayOrder>
        <itemName>url1</itemName>
        <osOptionsHideInIOS>false</osOptionsHideInIOS>
        <osOptionsHideInLinuxOS>false</osOptionsHideInLinuxOS>
        <osOptionsHideInMacOS>false</osOptionsHideInMacOS>
        <osOptionsHideInOtherOS>false</osOptionsHideInOtherOS>
        <osOptionsHideInWindowsOS>false</osOptionsHideInWindowsOS>
        <shouldOpenUrlInSameTab>false</shouldOpenUrlInSameTab>
    </embeddedServiceMenuItems>
    <isEnabled>true</isEnabled>
    <masterLabel>ChannelMenuSettings</masterLabel>
    <site>SnapInCommunity</site>
</EmbeddedServiceMenuSettings>
```

## Wildcard Support in the Manifest File

This metadata type doesn’t support the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

