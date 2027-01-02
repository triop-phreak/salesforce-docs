---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 43ef808219240edd49b6255dad83bfab56b3e91b62fed4e707c7328df44c7c73
title: Database Class Method Result Objects
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-dev/references/v69.0/apex/data/dml/langcon-apex-dml-database-result-classes.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/langcon-apex-dml-database-result-classes.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: abab3cc24f182afb6919f650cb54397e37c4269b21f27e2d37aeef4bb097adaa
products:
  - Salesforce Platform
---

# Database Class Method Result Objects

Database class methods return the results of the data operation. These result objects contain useful information about the data operation for each record, such as whether the operation was successful or not, and any error information. Each type of operation returns a specific result object type, as outlined below.

| Operation       | Result Class                                                                                                                                                 |
| --------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| insert, update  | [SaveResult Class](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_database_saveresult.htm)                       |
| upsert          | [UpsertResult Class](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_database_upsertresult.htm)                   |
| merge           | [MergeResult Class](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_database_mergeresult.htm)                              |
| delete          | [DeleteResult Class](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_database_deleteresult.htm)                   |
| undelete        | [UndeleteResult Class](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_database_undeleteresult.htm)               |
| convertLead     | [LeadConvertResult Class](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_class_database_leadconvertresult.htm)                  |
| emptyRecycleBin | [EmptyRecycleBinResult Class](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_database_EmptyRecycleBinResult.htm) |
