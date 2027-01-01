---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ee9e927126ec2612b9ae6e0dd492ee227e735dd8db1dd389d9797a049a1a75bf
title: Run the Data Processing Engine Definitions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_run_the_data_processing_engine_definitions_neworg.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_run_the_data_processing_engine_definitions_neworg.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 71cdd662ccc806f1f891c5a953d141aa4c295854108577200a346923d4886f86
description: Run the Data Processing Engine definitions sequentially to migrate your data. After each run, confirm the accuracy of the migrated data before you proceed to run the next definition.
products:
  - Education
release: "264"
---
# Run the Data Processing Engine Definitions

Run the Data Processing Engine definitions sequentially to migrate your data. After each run, confirm the accuracy of the migrated data before you proceed to run the next definition.

To start migrating your data, run the Data Processing Engine definition EDA\_to\_EdCloud\_IntOrg\_CoreObjects\_UserRole\_Domain00\_DPE01. If the run is successful, validate the data, and then proceed to run the next definition.

We recommend that you use the guided flow to run the Data Processing Engine definitions in the correct sequence. If you run the definitions in the wrong order, you might encounter errors or failed runs.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/images/icon_note.png)

Note

- Running a definition again overwrites the migrated data.
- Some definitions require a Var\_User field to run. Enter the User ID of the default owner of the records.
- Ensure that the writeback user in the writeback node of the Data Processing Engine is the administrator. Alternatively, you can leave this field empty.

Use Monitor Workflows Services during each Data Processing Engine definition run to check the run status.

SEE ALSO:

- [Run a Data Processing Engine Definition from the Builder](https://help.salesforce.com/s/articleview?id=sf.task_definition_run_builder.htm&type=5)
- [Monitor Your Data Processing Engine Definition Runs](https://help.salesforce.com/s/articleview?id=sf.reference_data_processing_engine_monitor.htm&type=5)