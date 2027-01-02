---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 99786554808a9e1598e52b23d04f06716310a2baa3a673d31a0d5135f8b6a737
title: AR SpaceCapture User Experience
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/field-service-dev/guides/field-service/source-files/fsl-dev-mobile-lwc-space-capture-user-experience.md
canonical_url: https://developer.salesforce.com/docs/service/field-service-dev/guide/fsl-dev-mobile-lwc-space-capture-user-experience.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d3fb8f8379128b91ccc8ab8860f9871f6f6da22829b3d74e868874fe94c99e90
products:
  - Field Service
---

# AR SpaceCapture User Experience

Your component can deliver any user experience you desire, but you must follow a common flow for any component that calls for an AR SpaceCapture scan.

The user performs an action that triggers a space capture scan. The operating system provides messages for the user to aim the camera in the right direction and instructs the user to move the camera to the floors or ceilings. If the room scan isn’t successful, the operating system provides an error message.

![Space Capture user interface](https://developer.salesforce.com/media/field-service-dev/space_capture.png)

