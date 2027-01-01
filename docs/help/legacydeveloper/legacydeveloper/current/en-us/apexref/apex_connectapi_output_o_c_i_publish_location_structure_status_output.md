---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 92d05678eb8304367c5464a814f22313e57badb6200d87d1e3a1ec253fca99ba
title: ConnectApi.OCIPublishLocationStructureStatusOutputRepresentation
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_o_c_i_publish_location_structure_status_output.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_o_c_i_publish_location_structure_status_output.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: c7c12f1ac864fc51c41ceef4a9e0a697340ec48d600032b8554bba025dbe00fe
description: Detailed status of a publish location structure job.
---
# ConnectApi.OCIPublishLocationStructureStatusOutputRepresentation

Detailed status of a publish location structure job.

Subclass of [ConnectApi.OCIBaseOutputRepresentation](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_o_c_i_base_output.htm "Base Omnichannel Inventory output class.").

| Property Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| endTimeUTC | String | The UTC time when the job finished. (for example: "2020-07-06T22:54:08.012Z") | 51.0 |
| recordsProcessedCount | Integer | The number of records processed by the job. | 51.0 |
| recordsReadCount | Integer | The number of records read by the job. | 51.0 |
| recordsSkippedCount | Integer | The number of records skipped by the job. | 51.0 |
| startTimeUTC | String | The UTC time when the job started. (for example: "2020-07-06T22:53:06.788Z") | 51.0 |
| status | String | The status of the job. (e.g., "PENDING," "COMPLETED," etc.). | 51.0 |
| uploadId | String | Identifier of the job. | 51.0 |
| validationErrors | [List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list "Contains methods for the List collection type.")<String\> | List of any validation errors returned by the job. | 51.0 |
| validationStatus | String | The validation status of the job. | 51.0 |