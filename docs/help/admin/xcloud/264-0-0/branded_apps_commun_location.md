---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cbc5f29e131d5c6a684d76f6118bb39d2ecd79a6f45ee54495762fe3f72dca2a
title: Implement and Use Location-Based Features
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/branded_apps_commun_location.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.branded_apps_commun_location.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5af6a1289bf742caf594fc49cb28b04c608ce13f2ea0644b895df4744159e055
description: Show the current position on a map, provide directions, save the location when creating or updating a record, and otherwise add location awareness to your branded mobile apps.
products:
  - Experiences
  - Mobile App
  - Cross Cloud
release: "264"
---
# Implement and Use Location-Based Features

Show the current position on a map, provide directions, save the location when creating or updating a record, and otherwise add location awareness to your branded mobile apps.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-branded_apps_exp_cloud-264-0-0-production-enus/cea72282-8f88-4f2f-888c-f4101ed2e4d3/images/icon_note.png)

Note Using the LocationService API to create contact-based features works only in the mobile app, and not on mobile or desktop web.

You can develop and implement a Lightning web component using the LocationService API to get the current location, location updates, and access location-based features for your mobile app users.

Using LocationService in your Lightning web component is straightforward.

1. Import LocationService into your component definition.
2. Test to make sure LocationService is available before you call location functions.
3. Use the location functions to get or track the current location.

For complete details, see [Use Location on a Mobile Device](https://developer.salesforce.com/docs/component-library/documentation/en/lwc/lwc.use_locationservice) in the Lightning Web Components Developer Guide.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-branded_apps_exp_cloud-264-0-0-production-enus/cea72282-8f88-4f2f-888c-f4101ed2e4d3/images/icon_note.png)

Note To use LocationService API with a Mobile Publisher Android app, turn on the Fine Location app permission in Setup for Mobile Publisher. See [Enable App Permissions for Device Capabilities](https://help.salesforce.com/s/articleView?id=xcloud.branded_apps_user_permissions.htm&release=264.0.0&type=5 "Configure the permissions that your app needs in your Mobile Publisher project in Setup.") for instructions.

#### See Also

- [_Lightning Web Components Dev Guide_: Use Location on a Mobile Device](https://developer.salesforce.com/docs/component-library/documentation/en/lwc/lwc.use_locationservice)
- [_Lightning Web Components Dev Guide_: Use the LocationService API](https://developer.salesforce.com/docs/component-library/documentation/en/lwc/lwc.use_locationservice_in_a_lightning_component)
- [_Lightning Web Components Dev Guide_: Compatibility and Requirements](https://developer.salesforce.com/docs/component-library/documentation/en/lwc/lwc.use_locationservice_compatibility)
- [_Lightning Web Components Dev Guide_: Considerations and Limitations](https://developer.salesforce.com/docs/component-library/documentation/en/lwc/lwc.use_locationservice_considerations)