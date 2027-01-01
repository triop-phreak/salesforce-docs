---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1e35caa105ff869e9fc6264f5aacdad582efceb3352d65aad41c1b3f900cca60
title: Streamline Image Management by Retrieving Multiple Visual Remote Assistant (VRA) Images
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_fieldservice_260_vra_retrieve_images.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_fieldservice_260_vra_retrieve_images.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 60afa30bed57a92331a4deb2d42f715ef2574219d837775d9137114e1a492568
description: Efficiently capture multiple VRA session images at once and store them directly in Salesforce with the VRA Mass Image Retrieval screen flow. Centralizing these images on related records ensures easy access to historical session images for review and follow-up.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Streamline Image Management by Retrieving Multiple Visual Remote Assistant (VRA) Images

Efficiently capture multiple VRA session images at once and store them directly in Salesforce with the VRA Mass Image Retrieval screen flow. Centralizing these images on related records ensures easy access to historical session images for review and follow-up.

**Where:** This feature is available in Lightning Experience for Enterprise, Unlimited, and Developer editions with the Field Service managed package and Visual Remote Assistant installed.

**How:** Run the VRA Mass Image Retrieval screen flow, select a reference record, and define a session date range. The flow triggers a custom process that retrieves the selected images from secure cloud storage, saves these images as Salesforce files, and automatically links them to the session record for easy bulk management.

![VRA Mass Image Retrieval Screen Flow with fields for customer reference number and session date range"](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-salesforce_release_notes-260-0-0-production-enus/ba62a63b-6cd1-440e-8d24-e867afab0363/salesforce_release_notes/images/field_service/VRA_Image_Retrieval.png)

#### See Also

- [_Salesforce Help_: Set Up Visual Remote Assistant for Field Service](https://help.salesforce.com/s/articleView?id=sf.fs_intro_visual_assistance.htm&language=en_US)