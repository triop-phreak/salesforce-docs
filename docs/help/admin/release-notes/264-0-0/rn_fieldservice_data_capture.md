---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 99e72ff8aa3b431c7390a5cbfe12d04525e809b10a570031857167f2465c1fc3
title: Data Capture
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_fieldservice_data_capture.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_fieldservice_data_capture.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 83ef35826fddcdab8e685b1f35131e3cb2d23a9e76acf0f2725a4b968103bcaf
description: Discover what’s new for Data Capture and Discovery Framework Based Data Capture.
products:
  - Cross Cloud
release: "264"
---
# Data Capture

Discover what’s new for Data Capture and Discovery Framework Based Data Capture.

- **[Open a Cleared Form from a Deep Link in the Field Service Mobile App](https://help.salesforce.com/s/articleView?id=release-notes.rn_fieldservice_264_data_capture_cleared_form.htm&release=264.0.0&type=5)**  
    Add the `fsl__restart=true` parameter to the deep link that your external app uses to launch the Field Service mobile app and open a form. The app then opens the specified form cleared of previously entered values, so your technicians get a blank form every time. Previously, the app retained values between launches, so a deep link reopened the form with the earlier entries still in place.
- **[Complete Dynamic Data Capture Forms in One Voice-to-Form Session](https://help.salesforce.com/s/articleView?id=release-notes.rn_fieldservice_264_v2f_dynamic_datacapture.htm&release=264.0.0&type=5)**  
    Mobile workers speak their inputs once, and Voice to Form reveals hidden fields and maps values in the right order. Previously, spoken values for fields that weren't yet visible went unmapped, and mobile workers ran Voice to Form several times to finish a branching form.
- **[Get a Cleaner Look for Data Capture Forms](https://help.salesforce.com/s/articleView?id=release-notes.rn_fieldservice_264_data_capture_styling.htm&release=264.0.0&type=5)**  
    Data Capture forms look cleaner and more polished with rounded corners on inputs and containers. The refreshed styling appears automatically as the default, with no setup on your part. To go further, override the default styling to apply your organization's brand colors on top of the updated look.