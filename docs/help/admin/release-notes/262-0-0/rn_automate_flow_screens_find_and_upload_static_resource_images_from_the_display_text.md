---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f08127ebf12d62e08a2f6fad349072f73c169046b5b02fe387399fd196c3d7be
title: Add Static Resource Images to Display Text Without Leaving Flow Builder (Generally Available)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_automate_flow_screens_find_and_upload_static_resource_images_from_the_display_text.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_automate_flow_screens_find_and_upload_static_resource_images_from_the_display_text.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2ce25ada597e227f5dddea5d92610eb656268cfde6dcc07a8e7495232a09de36
description: Seamlessly browse for and upload static resource images directly from within the Display Text component. The Image option, which is now generally available, includes some changes since the beta release. Previously, to add a static resource image, you went to the Static Resources page in Setup to get the names of existing images and then used them in the component. Now, in a streamlined two-step process, you can search for existing images, upload new ones, and add alternate text all from within the screen flow.
products:
  - Cross Cloud
release: "262"
---
# Add Static Resource Images to Display Text Without Leaving Flow Builder (Generally Available)

Seamlessly browse for and upload static resource images directly from within the Display Text component. The Image option, which is now generally available, includes some changes since the beta release. Previously, to add a static resource image, you went to the Static Resources page in Setup to get the names of existing images and then used them in the component. Now, in a streamlined two-step process, you can search for existing images, upload new ones, and add alternate text all from within the screen flow.

**Where:** This change applies to Lightning Experience and Salesforce Classic in Essentials, Pro Suite, Professional, Enterprise, Performance, Unlimited, and Developer editions.

**Who:** To search static resource images from the Display Text component, you need the View Setup and Configuration user permission. To upload static resource images from the Display Text component, you need the Customize Application user permission.

**Why:** Static resource images are packageable, persistent, and reliable. They remain available even when you deploy the flow to a different org or Experience Cloud site. You can also track exactly where a static resource image is used. This visibility helps you maintain referential integrity and make informed decisions during long-term maintenance.

**How:** In the Display Text component, click ![The image icon in the Display Text screen component](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-262-0-0-production-enus/e945111b-3e0a-4011-accc-d5949363bfcc/salesforce_release_notes/images/automate/rn_automate_display_text_cmp_image.png), and then select **Add Image from Static Resources**.

![The Add Image from Static Resources option within the Display Text component](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-262-0-0-production-enus/e945111b-3e0a-4011-accc-d5949363bfcc/salesforce_release_notes/images/automate/rn_automate_flow_screens_add_static_resource_image_option.png)

In the Add Static Resource Image window, search for and select an existing static resource image, or upload a new image that is 2.5 MB or smaller.

![Add Static Resource Image window showing options to upload a new image or select a preexisting static resource image](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-262-0-0-production-enus/e945111b-3e0a-4011-accc-d5949363bfcc/salesforce_release_notes/images/automate/rn_automate_flow_screens_add_static_resource_image.png)

Next, in the Add Alt Text window, add alt text to describe the image or mark it as decorative if it doesn’t have informational value. With alt-text configuration integrated directly into the upload process, you effortlessly meet accessibility standards for all your customers.

![Add Alt Text window showing options to add alternate text for the selected image or mark it as decorative](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-262-0-0-production-enus/e945111b-3e0a-4011-accc-d5949363bfcc/salesforce_release_notes/images/automate/rn_automate_flow_screens_add_alt_text.png)

#### See Also

- [_Salesforce Help_: Display Text Screen Output Component](https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_screencmp_display_text.htm&type=5&language=en_US)