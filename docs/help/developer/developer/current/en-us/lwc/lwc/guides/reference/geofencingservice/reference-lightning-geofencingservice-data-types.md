---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9365a75380ee250fe446a0e752ae705d7f2adfde906d46e38e8fec790a059f48
title: GeofencingService Data Types
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/reference/geofencingservice/reference-lightning-geofencingservice-data-types.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/reference-lightning-geofencingservice-data-types.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a4e325513c0d6b794205a19532f2ae4ea75bed570b21dcd429fa4b2d80b88ae6
products:
  - Salesforce Platform
---
# GeofencingService Data Types

GeofencingService defines and uses several data types.


## Geofence

An object representing the coordinates and radius of the geofence region.

| **Property Name** | **Type** | **Description**                                                   | **Example**               |
| ----------------- | -------- | ----------------------------------------------------------------- | ------------------------- |
| `latitude`        | Number   | The latitude, in degrees. Ranges from -90 to 90.                  | 37.785834                 |
| `longitude`       | Number   | The longitude, in degrees. Ranges from -180 to 180.               | -122.406417               |
| `radius`          | Number   | The radius of the geofence in meters.                             | 5                         |
| `notifyOnEntry`   | Boolean  | Monitors the entry into the geofence radius. Defaults to `true`.  | `false`                   |
| `notifyOnExit`    | Boolean  | Monitors the exit out of the geofence radius. Defaults to `true`. | `false`                   |
| `message`         | String   | Notification triggered by a geofence event.                       | “Geofence region entered” |
| `triggerOnce`     | Boolean  | Removes geofence after it’s triggered. Defaults to `true`.        | `false`                   |


## GeofencingServiceFailure

An object representing an error that occurred when accessing GeofencingService features.

| **Property Name** | **Type**                      | **Description**                                                                                                                                                                                                                                                                                                   |
| ----------------- | ----------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `code`            | GeofencingServiceFailureCode  | A value representing the reason for a location error. Possible failure codes include: <ul><li>`locationServiceDisabled`</li><li>`userDeniedPermission`</li><li>`userDisabledPermission`</li><li>`unavailableOnHardware`</li><li>`maxGeofenceMonitoredReached`</li><li>`invalidLatitude`</li><li>`invalidLongitude`</li><li>`serviceNotEnabled`</li><li>`nativeError`</li></ul>  |
| `message`         | String                        | A string value explaining the reason for the failure. This value is suitable for use in user interface messages. The message is provided in English and isn’t localized.                                                                                                                                         |


**note:** `nativeError` is a special case because it represents an error that’s specific to the underlying platform (Android or iOS). If you receive this failure, check the `message` value for details.
 
