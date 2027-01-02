---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7111997a1947d8b20bf9c619ab8b91c1e47d5d77b62d4baad49a4e5f0e734db2
title: MobileDeviceAppRegistration
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-mobiledeviceappregistration.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-mobiledeviceappregistration.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4adb8056cca339b5d545a3cb39841b1894790016c24ae94cc6471ab9af85f665
products:
  - Salesforce Platform
---

# MobileDeviceAppRegistration

Represents the details provided in a mobile device registration event from an app that uses the Engagement Mobile SDK. This object is available in API version 65.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [MobileDeviceAppRegistration](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_mobiledeviceappregistration.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`DatetimeInDevice`|Date Time In Device|datetime| | | | |
|`DeviceModel`|Device Model|string| |100| | |
|`DevicePlatform`|Device Platform|string| |100| | |
|`DeviceSystemToken`|Device System Token|string| |4000| | |
|`DeviceSystemTokenHash`|Device System Token Hash|string| |255| | |
|`DeviceTimezone`|Device Time zone|string| |50| | |
|`DeviceVersion`|Device Version|string| |100| | |
|`Deviceid`|Device ID|string| |200| | |
|`Eventid`|Event ID|string| |200| | |
|`Id`|MobileDeviceAppRegistration ID|id| |18| | |
|`IsBackgroundRefreshEnabled`|Background Refresh Enabled|boolean| | | | |
|`IsBluetoothEnabled`|Bluetooth Enabled|boolean| | | | |
|`IsDst`|Daylight Savings Time|boolean| | | | |
|`IsLocationEnabled`|Location Enabled|boolean| | | | |
|`IsPushEnabled`|Push Enabled|boolean| | | | |
|`Locale`|Locale|string| |55| | |
|`MobileAppName`|Mobile App Name|string| |200| | |
|`MobileAppVersion`|Mobile App Version|string| |100| | |
|`MobileAppid`|Mobile App ID|string| |200| | |
|`PartyIdentificationName`|Party Identification Name|string| |255| | |
|`PartyIdentificationNumber`|Party Identification Number|string| |255| | |
|`PartyIdentificationType`|Party Identification Type|string| |255| | |
|`RegistrationDatetime`|Registration Datetime In Service|datetime| | | | |
|`Registrationid`|Registration ID|string| |200| | |
|`SdkVersion`|SDK Version|string| |100| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

