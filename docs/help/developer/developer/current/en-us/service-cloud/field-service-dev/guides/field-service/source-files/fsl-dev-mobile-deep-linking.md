---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 99209151371e5bed3e87f4681dbbf76a147a793dc2e81b4bf6fef46b9a614587
title: Configure Deep Linking for the Field Service Mobile App
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/field-service-dev/guides/field-service/source-files/fsl-dev-mobile-deep-linking.md
canonical_url: https://developer.salesforce.com/docs/service/field-service-dev/guide/fsl-dev-mobile-deep-linking.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b8a73927601899175ff20358a8a933fef476dc62adbfb34f7710226975ffe99e
products:
  - Field Service
---

# Configure Deep Linking for the Field Service Mobile App

Your field technicians rely on their mobile devices to perform complex tasks, and some of those tasks require them to navigate between multiple tabs, flows, or actions. With deep linking, you can send users directly to the right spot in the app.

Deep linking enables mobile apps to interact with each other using links called URIs, or Uniform Resource Identifiers. URIs have the power to point users to a specific location in a mobile app. Field Service has a pre-defined URI scheme that allows users to launch the Field Service app from a link in an email, website, or third-party application. An administrator or developer can create custom URIs to display specific tabs in the Field Service app. For example, you could integrate a third-party app that your field technicians use for billing.

If an unauthenticated user taps on a Field Service URI, they will be taken to the login screen. Once they log in, they need to tap the URI again to view the linked page.

-   **[Deep Linking Schema for the Field Service Mobile App](https://developer.salesforce.com/docs/service/field-service-dev/guide/fsl-dev-mobile-deep-linking-schema.md)**  


    Use the predefined URI schema for the Field Service mobile app on Android and iOS devices.

-   **[Hide Deep Linking Security Dialog](https://developer.salesforce.com/docs/service/field-service-dev/guide/fsl-dev-mobile-deep-linking-hide-security-dialog.md)**  


    Each time a user opens a deep link to an action from the Field Service mobile app, a security dialog prompts the user to confirm the action. You can hide this Launch action? dialog by configuring the deep link URL with a security key.

-   **[Pass Data to an LWC with Deep Linking](https://developer.salesforce.com/docs/service/field-service-dev/guide/fsl-dev-mobile-deep-linking-pass-data.md)**  


    Pass data between Lightning web components (LWC) or from external apps to an LWC with deep linking. LWC with deep linking is available for the Field Service mobile app on both Android and iOS devices.


