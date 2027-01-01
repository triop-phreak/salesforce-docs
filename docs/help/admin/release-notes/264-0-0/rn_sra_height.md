---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 90742de8ffc4a6cd5abfc86fc6ba476989b1ef54b3c585182bdef5bf5f3883b1
title: Set the Maximum Height of the Service Assistant Component
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_sra_height.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_sra_height.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0c76036d1556f4cafde58076d2b039d918035f6c080745ad5b9d8dce74c45726
description: You can now set the maximum height of the Service Assistant component in Lightning App Builder. Previously, the component had no maximum height. With this change, the default maximum height is 640 pixels. You can change it to any value from 500 to 1,000 pixels to fit your page layout.
products:
  - Cross Cloud
release: "264"
---
# Set the Maximum Height of the Service Assistant Component

You can now set the maximum height of the Service Assistant component in Lightning App Builder. Previously, the component had no maximum height. With this change, the default maximum height is 640 pixels. You can change it to any value from 500 to 1,000 pixels to fit your page layout.

**Where:** This change applies to Lightning Experience in Enterprise, Unlimited, and Developer editions with Einstein for Service, Agentforce for Service, and Agentforce 1 editions. This feature requires the Service Planner Add-on and Adaptive Experience Add-on licenses.

**Feature Support:** This feature is available in Service Assistant for Case, Messaging, and Voice.

**When:** This change is available starting December 2, 2026.

**Who:** To configure the maximum height of the Service Assistant component, admins need the Service Planner Builder permission set.

**Why:** A component with no height limit can push other components down the page or force reps to scroll past it. A maximum height keeps Service Assistant in proportion with the rest of the record page, so reps can see their other work without extra scrolling.

**How:** Open Lightning App Builder for the record page that Service Assistant is added to. Select the Service Assistant component to open the component settings. In the **Adjust Max Height (in Pixels)** field, enter a value from 500 to 1,000. Save your page layout.

![The Adjust Max Height (in Pixels) field in the Service Assistant component settings in Lightning App Builder](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/salesforce_release_notes/images/rn_sra_comp_height.png)

#### See Also

- [_Salesforce Help:_ Adjust Maximum Component Height](https://help.salesforce.com/s/articleView?id=service.sp_comp_height_config.htm&language=en_US)