---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d91968653a3d4dd362bfcaf6965a2a3005db72f96c3644b9b43d8e8591519c52
title: Use the AR SpaceCapture API
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/field-service-dev/guides/field-service/source-files/fsl-dev-mobile-lwc-space-capture-use.md
canonical_url: https://developer.salesforce.com/docs/service/field-service-dev/guide/fsl-dev-mobile-lwc-space-capture-use.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 71dea551049db4d3b83e14645418814ce747202146790c65520352abfcad9db5
products:
  - Field Service
---

# Use the AR SpaceCapture API

To develop an LWC with AR Space Capture features, use the AR SpaceCapture API as your method for accessing a device’s native AR functionality.

## 1. Add AR SpaceCapture to an LWC

In your component’s JavaScript file, import ARSpaceCapture using the standard JavaScript import statement. Specifically, import the `getARSpaceCapture()` factory function from the `lightning/mobileCapabilities` module.

```javascript
import {getARSpaceCapture} from 'lightning/mobileCapabilities';
```

After it’s imported into your component, use the factory function to get an instance of ARSpaceCapture. With your ARSpaceCapture instance, use the utility functions and constants to verify availability. Then use the feature functions to perform the associated functionality.

## 2. Test AR SpaceCapture Availability

AR SpaceCapture depends on physical device hardware and platform features. A component that uses SpaceCapture renders without errors on a desktop computer or in a mobile browser, but SpaceCapture functions fail. To avoid these errors, test if SpaceCapture functionality is available before you use it.

```javascript
handleCheckARSpaceCaptureClick(event) {
    const myARSpaceCapture = getARSpaceCapture();
    if(myARSpaceCapture.isAvailable()) {
	 // Perform next operations
  } else {
	// AR SpaceCapture isn't available, or consuming app hasn’t implemented it
	// Not running on hardware with AR functionality, etc.
	// Handle with message, error, beep, and so on
  }
}
```

## 3. Start an AR SpaceCapture Scan

Start a room scan with the `scanRoom()` function. You can then handle the JSON file that represents the USDZ file as required.

For example:

```javascript
handleScanRoomClicked(event) {
    if (this.myARSpaceCapture != null && this.myARSpaceCapture.isAvailable()) {
        this.myARSpaceCapture.scanRoom()
            .then((arSpaceCaptureResult) => {
                console.log(JSON.stringify(arSpaceCaptureResult, undefined, 2))
            })
            .catch((error) => {
                console.log(error);
            });
    }
}
```

Considerations:

-   The floor must be leveled when starting the scan.
-   A scanned space includes only items that are on the same level.

