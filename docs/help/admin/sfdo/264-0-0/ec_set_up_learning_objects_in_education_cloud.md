---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 33406ba5cc3419325bca716878782a4420cd1cbfdb961e5701e8d2e4308a812c
title: Set Up Learning Objects in Education Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_set_up_learning_objects_in_education_cloud.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_set_up_learning_objects_in_education_cloud.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b9ce67b6ab0363378817f0070f5950a9673ac37e091b8b1249f37087ab0b5498
description: If a required field on a target object doesn’t have the corresponding lookup in the source object, the migration run fails. Create dummy records on such target objects to avoid failures due to unavailable lookup fields.
products:
  - Education
release: "264"
---
# Set Up Learning Objects in Education Cloud

If a required field on a target object doesn’t have the corresponding lookup in the source object, the migration run fails. Create dummy records on such target objects to avoid failures due to unavailable lookup fields.

1. From the App Launcher, find and select **Learnings**.
2. Click **New**.
3. For name, enter Dummy, and then save your changes.
4. Similarly, create dummy records on Learning Program, Learning Program Plan, Learning Achievement, and Learning Outcome Item.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/images/icon_note.png)
    
    Note When you create dummy records for the child objects, learning program plan, and learning outcome item, associate them with the dummy records of the parent objects, learning program, and learning achievement, respectively.