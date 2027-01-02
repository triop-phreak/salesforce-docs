---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 76de156c8310e7ca46824f9090b2c73c8516338d454cb9d737e4e766f9cd7a1a
title: Capture a Space on a Mobile Device
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/field-service-dev/guides/field-service/source-files/fsl-dev-mobile-lwc-space-capture.md
canonical_url: https://developer.salesforce.com/docs/service/field-service-dev/guide/fsl-dev-mobile-lwc-space-capture.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 86e28509cbcbc420d211dc08e67db2f9a2cbbed77c4388e7bc1772072adcb3f7
products:
  - Field Service
---

# Capture a Space on a Mobile Device

Create a Lightning web component (LWC) that uses the AR SpaceCapture plugin to create a 2D or 3D model of a room. The model is created by interactively scanning the physical environment using the device’s Lidar capabilities.

**note:** This AR SpaceCapture plug-in is supported only by iOS devices that have Lidar (iPhone 12 pro+ and iPad Pro and above), and that are running on iOS 16.0+ and iPadOS 16.0+.

**note:** This AR SpaceCapture plugin is for use only in the Field Service mobile app.

-   **[Use the AR SpaceCapture API](https://developer.salesforce.com/docs/service/field-service-dev/guide/fsl-dev-mobile-lwc-space-capture-use.md)**  


    To develop an LWC with AR Space Capture features, use the AR SpaceCapture API as your method for accessing a device’s native AR functionality.

-   **[AR SpaceCapture User Experience](https://developer.salesforce.com/docs/service/field-service-dev/guide/fsl-dev-mobile-lwc-space-capture-user-experience.md)**  


    Your component can deliver any user experience you desire, but you must follow a common flow for any component that calls for an AR SpaceCapture scan.

-   **[AR SpaceCapture Example](https://developer.salesforce.com/docs/service/field-service-dev/guide/fsl-dev-mobile-lwc-space-capture-example.md)**  


    The component’s HTML template is minimal and includes a button that initiates the room scan.

-   **[AR SpaceCapture API](https://developer.salesforce.com/docs/service/field-service-dev/guide/fsl-dev-mobile-lwc-space-capture-api.md)**  


    Access a device’s camera and AR capabilities from an LWC.


**See Also**  


-   [Apple’s RoomPlan](https://developer.apple.com/augmented-reality/roomplan)

