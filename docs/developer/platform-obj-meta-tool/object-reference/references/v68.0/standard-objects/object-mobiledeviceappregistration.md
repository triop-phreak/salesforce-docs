---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 065c10e52279d540a0b3c0dbfc808a5994093010687c9882402584f846a2b68f
title: MobileDeviceAppRegistration
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-mobiledeviceappregistration.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-mobiledeviceappregistration.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ac4e8b5c5a29592964f55dea390abe90843bba2d5f10788907404999eb224527
products:
  - Salesforce Platform
---
# MobileDeviceAppRegistration

Represents the details provided in a mobile device registration event from an app that uses the Engagement Mobile SDK.

## Version

Introduced in API version 65.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Fields

### DatetimeInDevice

- **Type:** dateTime
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** The date and time of the registration event, based on values provided by the device.

### DeviceModel

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The model of the device that’s being registered, such as `iPhone 17` or `Google Pixel`.

### DevicePlatform

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The operating system of the mobile device, such as `iPhone OS` or `Android`.

### DeviceSystemToken

- **Type:** string
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** A unique token that represents the mobile device. The push notification service (such as Apple Push Notification service or Firebase Cloud Messaging) uses this token to deliver messages to the device.

### DeviceSystemTokenHash

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** A hash of the device token.

### DeviceTimezone

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The time zone that the device is located in when the registration event occurs.

### DeviceVersion

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The version or model number of the device.

### Deviceid

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** A unique identifier for the mobile device.

### Eventid

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** A unique identifier for the registration event.

### IsBackgroundRefreshEnabled

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** Indicates whether the device gives permission for the app to receive updates while it’s in the background.
- **Default value:** false

### IsBluetoothEnabled

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** Indicates whether Bluetooth is enabled on the device.
- **Default value:** false

### IsDst

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** Indicates whether the device’s locale observes daylight saving time (DST).
- **Default value:** false

### IsLocationEnabled

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** Indicates whether the device has location services enabled for the app.
- **Default value:** false

### IsPushEnabled

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** Indicates whether the device has push notifications enabled for the app.
- **Default value:** false

### Locale

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The locale string for the device, such as `en_US` or `ja_JP`.

### MobileAppName

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The name of the mobile app, as configured in Setup.

### MobileAppVersion

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The version number of the mobile app that generated the registration event.

### MobileAppid

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** A unique ID that represents the mobile app.

### PartyIdentificationName

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The name of the party identifier for identity resolution rules.

### PartyIdentificationNumber

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The ID used for identity resolution comparisons.

### PartyIdentificationType

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** A string that provides additional information about the type of party identifier used, such as `Driver License` or `SSN`.

### RegistrationDatetime

- **Type:** dateTime
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** The date and time when the registration event occurred.

### Registrationid

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** A unique ID for the registration event.

### SdkVersion

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The version of the Mobile Engagement SDK that the app uses.

