---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f66b8c2a420adc054f1c1491b36c1804666c0c44e6c28eb0141584d1d4852a48
title: Enhance Productivity by Previewing Multiple Images in Data Capture Forms
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_fieldservice_260_multi_image.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_fieldservice_260_multi_image.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e7295937e52f4c6f364cd4eb05e67304d5bd7e6641e7e9250ebe0a59d9f8abd5
description: Give your mobile workers complete visual context for improved performance by displaying multiple related images directly within the Data Capture form, even when offline. The new Multiple Image Preview component can link to a record and access all images associated with it. Mobile workers can review images from previous jobs, and add images to the record after the form is created. They can preview thumbnails, zoom in on details, and swipe through a full-screen carousel of site photos. Previously, mobile workers could only view a single image that had to be uploaded when the form was created.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Enhance Productivity by Previewing Multiple Images in Data Capture Forms

Give your mobile workers complete visual context for improved performance by displaying multiple related images directly within the Data Capture form, even when offline. The new Multiple Image Preview component can link to a record and access all images associated with it. Mobile workers can review images from previous jobs, and add images to the record after the form is created. They can preview thumbnails, zoom in on details, and swipe through a full-screen carousel of site photos. Previously, mobile workers could only view a single image that had to be uploaded when the form was created.

**Where:** This feature is available in Lightning Experience in Enterprise, Unlimited, and Developer editions, and in the Field Service mobile app for Android and iOS .

**How:** In Flow Builder, add the Multiple Image Preview component to a screen and configure it to display images by linking to a record, such as a work order. You can define the maximum number of thumbnails to display. To enable offline viewing, make sure that the related records and images are primed using Briefcase Builder. The form must be loaded at least once while online, and all images must be loaded before the images can be accessed offline.

#### See Also

- [_Salesforce Help_: Data Capture Flow Screen Component: Multi Image Preview](https://help.salesforce.com/s/articleView?id=service.mfs_data_capture_components_multi_image.htm&language=en_US)