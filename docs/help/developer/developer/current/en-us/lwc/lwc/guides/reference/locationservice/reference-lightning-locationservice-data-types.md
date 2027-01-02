---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 04d117b4effcb7e41dc5061b449feb596c044b1b6f3db4b6dfe51f144bec452d
title: LocationService Data Types
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/reference/locationservice/reference-lightning-locationservice-data-types.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/reference-lightning-locationservice-data-types.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d251c706451ade94e232a33e1eb12e435ff43ff644788c40daea7d4e0fdbc302
products:
  - Salesforce Platform
---
# LocationService Data Types

LocationService defines several data types.

## `Location`

| Property Name | Type          | Description                                                                       | Example                                              |
| ------------- | ------------- | --------------------------------------------------------------------------------- | ---------------------------------------------------- |
| `coords`      | `Coordinates` | The physical location.                                                            | `{ latitude: 37.79542, longitude: -122.39357, ... }` |
| `timestamp`   | Number        | The time of the location reading, measured in milliseconds since January 1, 1970. | 1633040973009                                        |

## `Coordinates`

An object representing a specific point located on the planet Earth. Includes velocity details, if available. Includes accuracy information, to the best of the device’s ability to evaluate. Similar to a [GeolocationCoordinates](https://developer.mozilla.org/en-US/docs/Web/API/GeolocationCoordinates) in the Geolocation Web API.

| Property Name      | Type   | Description                                                                                    | Example     |
| ------------------ | ------ | ---------------------------------------------------------------------------------------------- | ----------- |
| `latitude`         | Number | The latitude, in degrees. Ranges from -90 to 90.                                               | 37.785834   |
| `longitude`        | Number | The longitude, in degrees. Ranges from -180 to 180.                                            | -122.406417 |
| `accuracy`         | Number | Optional. Accuracy of the location measurement, in meters, as a radius around the measurement. | 5           |
| `altitude`         | Number | Optional. Meters above sea level.                                                              | 0           |
| `altitudeAccuracy` | Number | Optional. Accuracy of the altitude measurement, in meters.                                     | -1          |
| `speed`            | Number | Optional. Velocity of motion, if any, in meters per second.                                    | 0           |
| `speedAccuracy`    | Number | Optional. Accuracy of the speed measurement, in meters.                                        | -1          |
| `heading`          | Number | Optional. Direction of motion, in degrees from true north. Ranges from 0 to 360.               | 0           |
| `headingAccuracy`  | Number | Optional. Accuracy of the heading measurement, in degrees.                                     | -1          |

**note:** As illustrated in the preceding examples, `accuracy` and other fields can be set to -1 as a special value that indicates _Not Recorded_. This can be due to a number of reasons, including temporary environmental conditions or permanent hardware limitations. Check for the -1 value if you depend on these fields.

Direction, as indicated by `heading`, is measured in degrees from due north. Positive values proceed clockwise around the compass. A compass, like a circle, has 360°, and so the values 0 and 360 are equivalent. While 360° is a valid value for `heading`, due north registers as 0° when returned by LocationService.

## `LocationServiceOptions`

An object representing configuration details for a location service session.

| Property Name        | Type    | Description                                                                                                                                                              | Example |
| -------------------- | ------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------- |
| `enableHighAccuracy` | Boolean | Whether to use high accuracy mode when determining location. Set to `true` to prioritize location accuracy. Set to `false` to prioritize battery life and response time. | `false` |

When `enableHighAccuracy` is set to `false`, accuracy is approximately to the nearest city block, or roughly 100 meters. The impact of your component on battery use is minimal.

When `enableHighAccuracy` is set to `true`, accuracy is as high as the device’s positioning hardware can achieve and your app’s permissions allow. If you’re making many requests, the impact of your component on battery use can be significant. Use high accuracy only when your feature needs it.

```javascript
{
  enableHighAccuracy: true;
}
```

## LocationServiceFailure

An object representing an error that occurred when accessing LocationService features.

| Property Name | Type                         | Description                                                                                                                                                                                                                                                            |
| ------------- | ---------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `code`        | `LocationServiceFailureCode` | A value representing the reason for a location error. Possible failure codes include the following: <ul><li>`locationServiceDisabled`</li><li>`userDisabledPermissions`</li><li>`userDeniedPermission`</li><li>`unavailableOnHardware`</li><li>`nativeError`</li></ul> |
| `message`     | String                       | A string value explaining the reason for the failure. This value is suitable for use in user interface messages. The message is provided in English, and isn’t localized.                                                                                              |

**note:** `nativeError` is a special case, and represents an error that’s specific to the underlying platform, Android or iOS. If you receive this failure, check the `message` value for details.
