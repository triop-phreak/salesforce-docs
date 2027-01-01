---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e351caa3f5d341a32759ccf05aadf0a6bac3f3e881d962cee9d941326e54a677
title: Validate the Migrated Data
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_validate_the_migrated_data.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_validate_the_migrated_data.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 72a2abef13551a7b0cda9fe37c309d9ecb600861088cd74653c22349adbb3509
description: Plan and test the migrated data to ensure its accuracy and completeness.
products:
  - Education
release: "264"
---
# Validate the Migrated Data

Plan and test the migrated data to ensure its accuracy and completeness.

We recommend that you create test plans for each run, and for post migration of all data. The test plans must include comprehensive data validation procedures to ensure data accuracy, completeness, and integrity.

After each successful Data Processing Engine definition run, validate the migrated data:

- Verify the record counts.
- Run data quality checks.
- Compare the migrated data against your current system's data.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/images/icon_note.png)

Note Data migration to Education Cloud doesn’t remove data from the source objects. You must update your user profiles, reports, and any other configurations to ensure that only the newly migrated data in Education Cloud is used and represented.