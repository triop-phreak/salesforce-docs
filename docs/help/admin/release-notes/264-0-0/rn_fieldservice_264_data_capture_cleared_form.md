---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 258e22064d405edb9a8b305d6582a59e2b5c679a40fbfb94ddcb47dd04913efd
title: Open a Cleared Form from a Deep Link in the Field Service Mobile App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_fieldservice_264_data_capture_cleared_form.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_fieldservice_264_data_capture_cleared_form.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 647d5ddeb1b792386fa541ab826380f6b8f6beea9bb8d149ac4d427ea1aad4da
description: Add the fsl__restart=true parameter to the deep link that your external app uses to launch the Field Service mobile app and open a form. The app then opens the specified form cleared of previously entered values, so your technicians get a blank form every time. Previously, the app retained values between launches, so a deep link reopened the form with the earlier entries still in place.
products:
  - Cross Cloud
release: "264"
---
# Open a Cleared Form from a Deep Link in the Field Service Mobile App

Add the `fsl__restart=true` parameter to the deep link that your external app uses to launch the Field Service mobile app and open a form. The app then opens the specified form cleared of previously entered values, so your technicians get a blank form every time. Previously, the app retained values between launches, so a deep link reopened the form with the earlier entries still in place.

**Where:** This change applies to the Field Service mobile app for Android and iOS.