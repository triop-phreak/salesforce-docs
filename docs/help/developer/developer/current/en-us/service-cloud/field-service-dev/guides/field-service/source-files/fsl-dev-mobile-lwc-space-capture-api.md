---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 97ddd60a5e92b4d50fde4c3971ab179f0af3d0b42a4c55f4ebe1726ef158ceaf
title: AR SpaceCapture API
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/field-service-dev/guides/field-service/source-files/fsl-dev-mobile-lwc-space-capture-api.md
canonical_url: https://developer.salesforce.com/docs/service/field-service-dev/guide/fsl-dev-mobile-lwc-space-capture-api.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 08a48b39d10cbb6a1ac91aba2ae1f9dc84b52f9d7b8fb0d869428cd98baebb50
products:
  - Field Service
---

# AR SpaceCapture API

Access a device’s camera and AR capabilities from an LWC.

```javascript
function scanRoom(options) {
	return new Promise((resolve, reject) => {
		// Implement the logic to scan the room using the provided options
		// and return the ARSpaceCaptureResult
		// When the scan is complete, resolve the promise with the result
		resolve({
			// Populate the ARSpaceCaptureResult object with the appropriate data
		});
	});
}
```

