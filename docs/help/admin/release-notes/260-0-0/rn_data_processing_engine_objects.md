---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d4ed650280a6a291ac50aa4f64f85826e713560513e4fcbdacfb5349ae446a3c
title: Changed Objects in Monitor Workflow Services for Data Processing Engine
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_data_processing_engine_objects.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_data_processing_engine_objects.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ad7d965d8dd9637e6b0cc31324506544ea9a6e8aa66bfa982701eb88dc9bdf90
description: Do more with the updated Monitor Workflow Services objects.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Changed Objects in Monitor Workflow Services for Data Processing Engine

Do more with the updated Monitor Workflow Services objects.

Learn about the stage during which a Data Processing Engine definition's run failed

Use the new ExecutionStage field on the existing Batch Job object.

Learn about the count of records provided as input and processed by a Data Processing Engine definition's run

Use the new TotalInputRecordCount and TotalProcessedRecordCount fields on the existing Batch Job object.

Monitor execution and writeback capacity usage of Data Processing Engine runs

Use the new UtilisedExecutionLimit and UtilisedWritebackLimit fields on the existing Batch Job object.

Track input, output, and failed record counts of a Data Processing Engine definition's run batch job part

Use the new InputRowCount, OutputRowCount, and FailedRowCount fields on the existing Batch Job object.

Know the writeback user of a Data Processing Engine definition's run batch job part

Use the new UserReference fields on the existing Batch Job object.