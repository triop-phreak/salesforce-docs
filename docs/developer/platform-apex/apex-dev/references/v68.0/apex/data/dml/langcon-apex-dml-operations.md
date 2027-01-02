---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8f04c2385c18cda7d9f2ec2ad0ed6d5b422cb48aa162462ad0dd7d072bd047c1
title: DML Operations
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-dev/references/v68.0/apex/data/dml/langcon-apex-dml-operations.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/langcon-apex-dml-operations.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: da7463e38a1950888b7e64826c6196590a0579ad79f062080ff8cf0b0c16993b
products:
  - Salesforce Platform
---

# DML Operations

Using DML, you can insert new records and commit them to the database. You can also update the field values of existing records.

- **[Inserting and Updating Records](https://developer.salesforce.com/docs/platform/apex-dev/references/dml/langcon-apex-dml-examples-insert-update.md)**


    Using DML, you can insert new records and commit them to the database. Similarly, you can update the field values of existing records.

- **[Upserting Records](https://developer.salesforce.com/docs/platform/apex-dev/references/dml/langcon-apex-dml-examples-upsert.md)**

- **[Merging Records](https://developer.salesforce.com/docs/platform/apex-dev/references/dml/langcon-apex-dml-examples-merge.md)**


    When you have duplicate lead, contact, case, or account records in the database, cleaning up your data and consolidating the records is a good idea. You can merge up to three records of the same sObject type. The `merge` operation merges the duplicate records into the main record, deletes the duplicate records, and reparents any related records.

- **[Deleting Records](https://developer.salesforce.com/docs/platform/apex-dev/references/dml/langcon-apex-dml-examples-delete.md)**

- **[Restoring Deleted Records](https://developer.salesforce.com/docs/platform/apex-dev/references/dml/langcon-apex-dml-examples-undelete.md)**

- **[Converting Leads](https://developer.salesforce.com/docs/platform/apex-dev/references/dml/langcon-apex-dml-examples-convertlead.md)**
