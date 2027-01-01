---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e9b1cb4a80a5182433f831b3c6e84b108a4d3aa6abf03cca858d7f4c7c3df60c
title: Field Service Mobile
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_fieldservice_mobile.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_fieldservice_mobile.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 890459689976600f56f3a64505a29d2be04e6a312980d78c4a5516fb9d35016f
description: Explore what’s new in Field Service mobile, designed to help mobile workers provide outstanding service.
products:
  - Cross Cloud
release: "264"
---
# Field Service Mobile

Explore what’s new in Field Service mobile, designed to help mobile workers provide outstanding service.

- **[Ease Field Service Mobile Experience Setup with Your Coding Agent](https://help.salesforce.com/s/articleView?id=release-notes.rn_fieldservice_264_headless_mobile_setup.htm&release=264.0.0&type=5)**  
    Configure the mobile experience for your technicians using conversational prompts, with no manual setup required. Accelerate deployment and simplify setup by applying custom branding, turning on AI features, and creating or migrating Data Capture forms in minutes, saving significant time.
- **[Data Capture](https://help.salesforce.com/s/articleView?id=release-notes.rn_fieldservice_data_capture.htm&release=264.0.0&type=5)**  
    Discover what’s new for Data Capture and Discovery Framework Based Data Capture.
- **[Keep GIS Data On-Premises with ArcGIS Enterprise Support for Native GIS](https://help.salesforce.com/s/articleView?id=release-notes.rn_fieldservice_264_native_gis_arcgis_enterprise.htm&release=264.0.0&type=5)**  
    Run Native GIS on ArcGIS Enterprise to keep your GIS data on-premises. Previously, Native GIS worked only with ArcGIS Online. Use the same maps, feature layers, and Esri licensing you already rely on, without moving your data to the cloud.
- **[Send Field Service Technicians to a Custom LWC from a Push Notification](https://help.salesforce.com/s/articleView?id=release-notes.rn_fieldservice_264_mobile_push_lwc.htm&release=264.0.0&type=5)**  
    Custom notifications in the Field Service mobile app now support Target Page Reference, in addition to Target ID. Route your technicians to a specific destination—such as a custom Lightning web component tab—when they tap a notification. Previously, tapping a custom notification could only open a record page, so technicians had to hunt for the relevant tab or field.
- **[Work in Arabic in the Field Service Mobile App (Beta)](https://help.salesforce.com/s/articleView?id=release-notes.rn_fieldservice_264_mobile_arabic.htm&release=264.0.0&type=5)**  
    Give your Arabic-speaking technicians a Field Service mobile app in their language. The app is now available in Arabic on both iOS and Android.
- **[Show Only Applicable Work Step Actions](https://help.salesforce.com/s/articleView?id=release-notes.rn_fieldservice_264_mobile_hide_not_applicable.htm&release=264.0.0&type=5)**  
    Turn off the Not Applicable action so your technicians see only the Work Step actions their process uses. When your business process recognizes only completed and not-started work, the Not Applicable action is clutter that technicians can select by mistake—sometimes breaking downstream automation. Now you can hide the action from the Work Step action menu in the Field Service mobile app with a single setting.
- **[Alert Technicians to Emergency Dispatches with a Distinct Notification](https://help.salesforce.com/s/articleView?id=release-notes.rn_fieldservice_264_mobile_emergency_alert.htm&release=264.0.0&type=5)**  
    Make emergency dispatches impossible to miss. When you dispatch an emergency appointment, technicians hear a unique sound and feel a strong vibration that sets the alert apart from routine notifications. Previously, every Field Service mobile app notification sounded the same, making critical dispatches easy to miss.
- **[Boost Field Productivity with Native Salesforce Mobile Flows](https://help.salesforce.com/s/articleView?id=release-notes.rn_fieldservice_264_mobile_native_flows.htm&release=264.0.0&type=5)**  
    Flows in the Field Service mobile app now run on native architecture, providing faster performance and stronger offline capabilities. Technicians get quicker load times, smoother navigation, and lower storage usage. Flow screens now match the design of standard record forms, so expect UI changes across many fields and controls.
- **[Filter Out-of-Stock Products on the Products Consumed Tab](https://help.salesforce.com/s/articleView?id=release-notes.rn_fieldservice_264_mobile_out_of_stock_consumed.htm&release=264.0.0&type=5)**  
    Technicians can now use the Include Out of Stock toggle on the Products Consumed tab to show or hide out-of-stock products, just as they can on the Inventory tab. Turn on the toggle to show out-of-stock products, or turn it off to hide them and save scrolling time when working only with in-stock items. Previously, this toggle was available only on the Inventory tab.
- **[Update the Field Service Mobile App to Protect Against Stolen Tokens](https://help.salesforce.com/s/articleView?id=release-notes.rn_fieldservice_264_mobile_refresh_token.htm&release=264.0.0&type=5)**  
    Refresh Token Rotation (RTR) protects your Salesforce data by issuing a new refresh token every time the Field Service mobile app authenticates. This feature closes a gap where a threat actor tries to use a stolen token to access your org and your data. With RTR, a stolen token stops working almost immediately. This works in tandem with the previously announced refresh token idle security feature.