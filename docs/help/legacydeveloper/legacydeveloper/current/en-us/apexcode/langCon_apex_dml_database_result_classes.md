---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: bd693646b50f7b551911f2d5f57bb22f38bb1a62747ff908ba925a2233334a5e
title: Database Class Method Result Objects
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexcode/langCon_apex_dml_database_result_classes.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/langCon_apex_dml_database_result_classes.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2edd334948690f17d92fe5ce200979bfd7bfac8d133bcf925e48569f3574b08f
---
# Database Class Method Result Objects

Database class methods return the results of the data operation. These result objects contain useful information about the data operation for each record, such as whether the operation was successful or not, and any error information. Each type of operation returns a specific result object type, as outlined below.

| Operation | Result Class |
| --- | --- |
| insert, update | [SaveResult Class](https://developer.salesforce.com/docs/atlas.en-us.264.0.apexref.meta/apexref/apex_methods_system_database_saveresult.htm) |
| upsert | [UpsertResult Class](https://developer.salesforce.com/docs/atlas.en-us.264.0.apexref.meta/apexref/apex_methods_system_database_upsertresult.htm) |
| merge | [MergeResult Class](https://developer.salesforce.com/docs/atlas.en-us.264.0.apexref.meta/apexref/apex_class_database_mergeresult.htm) |
| delete | [DeleteResult Class](https://developer.salesforce.com/docs/atlas.en-us.264.0.apexref.meta/apexref/apex_methods_system_database_deleteresult.htm) |
| undelete | [UndeleteResult Class](https://developer.salesforce.com/docs/atlas.en-us.264.0.apexref.meta/apexref/apex_methods_system_database_undeleteresult.htm) |
| convertLead | [LeadConvertResult Class](https://developer.salesforce.com/docs/atlas.en-us.264.0.apexref.meta/apexref/apex_class_database_leadconvertresult.htm) |
| emptyRecycleBin | [EmptyRecycleBinResult Class](https://developer.salesforce.com/docs/atlas.en-us.264.0.apexref.meta/apexref/apex_methods_system_database_EmptyRecycleBinResult.htm) |