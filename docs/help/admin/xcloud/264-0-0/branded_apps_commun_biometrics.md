---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e919b1b0f0dd33defc6e4f2d6a0fe95c1c12020800cd0c22519961e48a03e12a
title: Identify a User with a Mobile Device’s Biometrics Capabilities
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/branded_apps_commun_biometrics.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.branded_apps_commun_biometrics.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d0c12a765c568fbac349c7748ab1d893a06c7c1cd72ea7ffb97c4bef8b0191ae
description: To access a device’s native biometrics functionality for additional authentication, develop a Lightning web component for your Experience Cloud app that uses BiometricsService API.
products:
  - Experiences
  - Mobile App
  - Cross Cloud
release: "264"
---
# Identify a User with a Mobile Device’s Biometrics Capabilities

To access a device’s native biometrics functionality for additional authentication, develop a Lightning web component for your Experience Cloud app that uses BiometricsService API.

You can incorporate biometric ID checks for features of your app that require additional authentication by developing a Lightning web component with BiometricsService API. For example, you can add a component that uses BiometricsService API to a site page that requires authentication before making a payment.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-branded_apps_exp_cloud-264-0-0-production-enus/cea72282-8f88-4f2f-888c-f4101ed2e4d3/images/icon_note.png)

Note The biometric ID check is local to the device and validates the identity of the user, but the biometric ID check doesn’t authenticate the user to the service.

Building biometrics-based functionality using BiometricsService API works only in the mobile app, not in the web version on mobile or desktop.

To allow users to log in to your app with biometric ID credentials, enable [biometric ID app unlock](https://help.salesforce.com/s/articleView?id=xcloud.branded_apps_exp_biometric_id_ios_android.htm&type=5&language=en_US). Use BiometricsService API to add biometric ID checks beyond your app’s login page.

Using BiometricsService API in your Experience Cloud app comprises two main tasks.

1. Develop a Lightning web component that uses BiometricsService API according to your app’s scenarios for biometric ID checks. See [Access a Mobile Device’s Biometrics Capabilities](https://developer.salesforce.com/docs/atlas.en-us.mobile_offline.meta/mobile_offline/use_biometricsservice.htm) in the Mobile and Offline Developer Guide.
2. In Experience Builder, add the Lightning web component to the applicable pages on your Experience Cloud site. See [Edit Pages and Components in Experience Builder](https://help.salesforce.com/s/articleView?id=experience.community_builder_edit_pages.htm&type=5&language=en_US) for more information.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-branded_apps_exp_cloud-264-0-0-production-enus/cea72282-8f88-4f2f-888c-f4101ed2e4d3/images/icon_note.png)

Note For iOS apps, you can customize the description that’s shown to app users when your app requests permission to use the device’s Face ID. In the [iOS App Permissions for Device Capabilities](https://help.salesforce.com/s/articleView?id=xcloud.branded_apps_user_permissions.htm&type=5&language=en_US) section of your app’s Setup for Mobile Publisher project, you can edit the permission description for Face ID.