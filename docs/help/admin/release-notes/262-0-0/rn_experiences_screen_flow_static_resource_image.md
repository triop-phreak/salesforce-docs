---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 708880e684dd1066a125c7502efff4eac15fb6b9c0107a6fb2d25396e67af6ee
title: Use Static Resource Images to Display Text in Screen Flows (Generally Available)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_experiences_screen_flow_static_resource_image.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_experiences_screen_flow_static_resource_image.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 28de343da73d5d2ab08862f12d44ff3e08170211efde39aff2803ae4de6d679a
description: Seamlessly browse for and upload static resource images directly from within the Display Text component. In the Display Text component, you can search for existing images, upload new ones, and add alternate text all from within the screen flow.
products:
  - Cross Cloud
release: "262"
---
# Use Static Resource Images to Display Text in Screen Flows (Generally Available)

Seamlessly browse for and upload static resource images directly from within the Display Text component. In the Display Text component, you can search for existing images, upload new ones, and add alternate text all from within the screen flow.

**Where:** This change applies to [Aura, LWR, and Visualforce sites](https://help.salesforce.com/s/articleView?id=experience.exp_cloud_basics_glossary.htm&type=5&language=en_US) accessed through Lightning Experience and Salesforce Classic in Enterprise, Performance, Unlimited, and Developer editions.

**Who:** To search static resource images from the Display Text component, you need the View Setup and Configuration user permission. To upload static resource images from the Display Text component, you need the Customize Application user permission.

**Why:** Static resource images are packageable, persistent, and reliable. They remain available even when you deploy the flow to a different org or Experience Cloud site. You can also track exactly where a static resource image is used. This visibility helps you maintain referential integrity and make informed decisions during long-term maintenance.

**How:** In the Display Text component, click ![The image icon in the Display Text screen component](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-262-0-0-production-enus/e945111b-3e0a-4011-accc-d5949363bfcc/salesforce_release_notes/images/automate/rn_automate_display_text_cmp_image.png), and then select **Add Image from Static Resources**.

#### See Also

- [Add Static Resource Images to Display Text Without Leaving Flow Builder (Generally Available)](https://help.salesforce.com/s/articleView?id=release-notes.rn_automate_flow_screens_find_and_upload_static_resource_images_from_the_display_text.htm&release=262.0.0&type=5 "Seamlessly browse for and upload static resource images directly from within the Display Text component. The Image option, which is now generally available, includes some changes since the beta release. Previously, to add a static resource image, you went to the Static Resources page in Setup to get the names of existing images and then used them in the component. Now, in a streamlined two-step process, you can search for existing images, upload new ones, and add alternate text all from within the screen flow.")