---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: aea4f65bdc05bc5531446905e06f2d242538e51d3502d021f6035932c0586297
title: Profile Data Stream Bundle Details
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_pers_mcn_for_pers_data_model_transfer_profile_data_stream_bundle.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_pers_mcn_for_pers_data_model_transfer_profile_data_stream_bundle.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: eb453fa75d332332df42ddc531d1e7d44fceeb35a130d452875b7fbd218872ac
description: The profile bundle data streams contain all necessary metadata to recreate profile objects and catalog objects, and all required Amazon S3 connector streams for catalog objects and user attributes.
products:
  - Marketing
  - Salesforce Personalization
release: "264"
---
# Profile Data Stream Bundle Details

The profile bundle data streams contain all necessary metadata to recreate profile objects and catalog objects, and all required Amazon S3 connector streams for catalog objects and user attributes.

When creating the profile data streams bundle, the metadata download tool:

- Generates the bundle using a predefined naming format:
    
    `<dataset_name>_Profile_Bundle_Data_Streams`, where `<dataset_name>` is the name associated with the Marketing Cloud Personalization dataset used
- Creates all enabled profile objects as Data Model Objects, and adds all user attributes to the Individual SSOT data model object.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_personalization-264-0-0-production-enus/b5be9b50-299e-41ec-8b38-c777c2161c32/images/icon_note.png)
    
    Note If these objects or attributes are being tracked in the sitemap, make sure to add them to the web schema and map them to the Individual DMO.