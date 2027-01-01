---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8448591df22e1f10fe150b59061128a571126d6e4ab397cd7c9e2d5d3d0d0e42
title: Measure Lengths with Augmented Reality on the Field Service Mobile App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/mfs_measure.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.mfs_measure.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6c12e47bab2819a3169b14c20234254d8b4869e6488ba02a39b46b1664cefb76
description: Mobile workers can use augmented reality to measure between two or more points directly from the Field Service mobile app.
products:
  - Field Service
release: "264"
---
# Measure Lengths with Augmented Reality on the Field Service Mobile App

Mobile workers can use augmented reality to measure between two or more points directly from the Field Service mobile app.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">The Field Service core features, managed package, and mobile app are available in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">To access the Field Service mobile app, users need the Field Service Mobile user license.</td></tr></tbody></table>

Instruct your mobile workers to tap the Measure global action and point their camera at the required object. They can then copy the measurement to their clipboard and paste it into the required field.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_note.png)

Note If you don’t want your mobile workers to use the Measure action, contact Salesforce Customer Support to disable the feature.

## Considerations for Using the Measure Action

- The action is supported on iPhone 11 and later with LiDAR support.
- Measurement accuracy can vary depending on lighting, contrast, and other environmental conditions.
- The action measures only straight lines and rectangular shapes.
- The measurement is a total of all the captured lines and doesn’t show the length of each line individually.
- The unit of measurement is taken from the device’s locale.
- For security purposes, after copying the measurement to the clipboard, you can paste the measurement only into a field in the Field Service mobile app.
- Mobile workers must grant the app permission to access the device’s camera.