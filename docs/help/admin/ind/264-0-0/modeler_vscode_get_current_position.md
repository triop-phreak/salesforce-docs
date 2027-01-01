---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 294abc41a4a1488b7a72c7ec7885a8fb53ae6a92c92cfa2d3349a80dbe5a0256
title: getCurrentPosition()
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_get_current_position.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_get_current_position.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b4a08c43d697ed95fb580e7e574bb9d27c374a04446376c915b6fd2b93c931bb
description: Gets the current device GPS position of a mobile device by querying the device’s location services and returns coordinates if available. By default, if high accuracy using GPS is not available, the mobile app switches to coarse location using cell or WiFi.
products:
  - Consumer Goods
release: "264"
---
# getCurrentPosition()

Gets the current device GPS position of a mobile device by querying the device’s location services and returns coordinates if available. By default, if high accuracy using GPS is not available, the mobile app switches to coarse location using cell or WiFi.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Consumer Goods Cloud enabled</td></tr></tbody></table>

## Parameters

- `options` object: Optional. Geolocation configuration object. Defaults to empty object {}.The options object may contain the following properties:
    - `maximumAge`: Integer. Maximum age (in milliseconds) of a cached position. If 0, the app ignores the cache and retrieves a fresh position. Default is 60000.
    - `timeout`: Integer. Maximum time (in milliseconds) to wait for position. If 0, the app returns a position immediately or times out. Default is 5000.
    - `isHighAccuracyOnly`: Boolean. If `true`, the app attempts to retrieve the location using only high-accuracy sources (GPS) and doesn't fall back to network-based location sources such as cellular or WiFi. Default is `false`.

## Returns

- Promise: A promise that resolves with one of the following:
    - The `Position` object uses these four properties to capture the device location:
        - `latitude`: (Number) The latitude coordinate in decimal degrees.
        - `longitude`: (Number) The longitude coordinate in decimal degrees.
        - `accuracy`: (Number) The accuracy level of the latitude and longitude coordinates in meters.
        - `altitude`: (Number) The altitude or height of position in meters.
    - null: If location services are disabled, unavailable, or the API timed out.
    - Rejects with error message: If validation of the `options` parameter fails.

## Considerations

When configuring location services in Consumer Goods Cloud, consider these key points to ensure optimal performance and accuracy:

- Default behavior: If GPS fails, the system uses network-based location (which is less accurate) to ensure better reliability for general use cases.
- High accuracy requirement: For situations where high accuracy is needed, set a timeout of 30 seconds or higher and `isHighAccuracyOnly` is true because GPS satellite acquisition takes longer than network location.
- Fresh data: Setting a lower `maximumAge` ensures that the system always uses the recent and most up-to-date coordinates for time-sensitive operations.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_vscode_modeler-264-0-0-production-enus/7bcf275c-90ae-4fff-9721-1ca0d4da13ba/images/icon_example.png)

Example Sample snippet using default options

```
// Uses default options as documented
// If high accuracy GPS fails or times out, automatically falls back to low accuracy 
// network-based location (cell towers/WiFi) for better reliability
Utils.getCurrentPosition().then(
    function(position) {
        if (Utils.isDefined(position)) {
            AppLog.info("Latitude: " + position.latitude);
            AppLog.info("Longitude: " + position.longitude);
            AppLog.info("Accuracy: " + position.accuracy + " meters");
        } else {
            // Location services are completely disabled on device
            AppLog.info("Location services are disabled");
        }
    },
    function(error) {
        AppLog.info("Failed to get position: " + error);
    }
);
```

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_vscode_modeler-264-0-0-production-enus/7bcf275c-90ae-4fff-9721-1ca0d4da13ba/images/icon_example.png)

Example Combined Options for Critical Operations

```
// Fresh position (max 10s old), 30 second timeout, GPS only - for precision-critical operations
// Higher timeout (30s) is crucial: GPS requires more time to acquire satellite fix 
// for high accuracy positioning compared to network-based location
// Low maximumAge ensures fresh coordinates, not stale cached data
// isHighAccuracyOnly: true prevents fallback to less accurate network location
Utils.getCurrentPosition({
    maximumAge: 10000,      // Accept position cached max 10 seconds ago
    timeout: 30000,          // Wait up to 30 seconds for GPS satellite fix
    isHighAccuracyOnly: true // No fallback to network location
}).then(
    function(position) {
        if (Utils.isDefined(position)) {
            // Use highly accurate, fresh position for critical operations
            var coords = {
                lat: position.latitude,
                lon: position.longitude,
                accuracy: position.accuracy,
                altitude: position.altitude
            };
            processHighAccuracyLocation(coords);
        }
    },
    function(error) {
        AppLog.info("Failed to get accurate position: " + error);
    }
);
```

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_vscode_modeler-264-0-0-production-enus/7bcf275c-90ae-4fff-9721-1ca0d4da13ba/images/icon_example.png)

Example Validation Error Handling

```
// Invalid options will be caught and rejected with detailed validation error message
Utils.getCurrentPosition({ timeout: "fast" }).then(
    function(position) {
        // Won't reach here if validation fails
    },
    function(error) {
        // Error message will indicate: "Geolocation validation failed: timeout: must be integer"
        // Ensure maximumAge and timeout are positive integers, isHighAccuracyOnly is boolean
        AppLog.info(error);
    }
);
```