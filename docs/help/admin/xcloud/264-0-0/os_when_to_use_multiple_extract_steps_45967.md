---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 64f08ce385b0f1be239625bb3ba5d0eb9ef127edcd904cad322a206f7fbe780b
title: When to Use Multiple Extract Steps
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_when_to_use_multiple_extract_steps_45967.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_when_to_use_multiple_extract_steps_45967.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2b375eee4dbcfc46e7a1f3c1b12d14ea3948d9e843df2b4ccdc73753888cf90e
description: "The number of extract steps that you need depends on how the object types that you’re extracting from are related. There are three basic scenarios: single, single with relationship notation, and multiple."
products:
  - Omnistudio
release: "264"
---
# When to Use Multiple Extract Steps

The number of extract steps that you need depends on how the object types that you’re extracting from are related. There are three basic scenarios: single, single with relationship notation, and multiple.

- Extracting data from a single object type, for example, Cases, requires only one extract step.
- Extracting data from a primary object and one or more parent objects also requires only one extract step. An example is extracting Cases with some Account data for each Case. See [Relationship Notation versus Multiple Extract Steps](https://help.salesforce.com/s/articleView?id=xcloud.os_relationship_notation_versus_multiple_extract_steps_45995.htm&release=264.0.0&type=5 "Using relationship notation improves the performance of Omnistudio Data Mappers that retrieve data from a parent of the primary object. Use this notation in the Extract JSON Paths for the parent object's fields instead of adding a second object in the Data Mapper's Extract tab.").
- Extracting data from a primary object and one or more child objects requires at least two extract steps, one for each object type.

For example, to find Cases by Case Number, you can use a filter such as CaseNumber = Number in the extract step.

The objects are queried in the order that you specify them in the extract steps. It's important for the third scenario, when you must use data from a previously read object to filter a subsequent object.

For example, to find all the cases associated with a specific account, you can read the account with a basic filter such as Id = Id in the first extract step. Then read the cases with a filter such as AccountId = Acct:Id in the second extract step. (The AccountId is a Case field; the Acct:Id is a reference to the Id field of the Account.)

This data is read into the extraction step JSON. The Extract Step JSON pane shows the top-level hierarchy defined by the output paths that you specify on this tab.

By default, if a value is null, no node is created for the field in the output JSON. To ensure that a node is created, regardless of whether the field is null, go to Options and check **Overwrite target for all null inputs**.

## What's Next

[Relationship Notation versus Multiple Extract Steps](https://help.salesforce.com/s/articleView?id=xcloud.os_relationship_notation_versus_multiple_extract_steps_45995.htm&release=264.0.0&type=5 "Using relationship notation improves the performance of Omnistudio Data Mappers that retrieve data from a parent of the primary object. Use this notation in the Extract JSON Paths for the parent object's fields instead of adding a second object in the Data Mapper's Extract tab.")