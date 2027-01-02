---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3d075e104edbfb12a255ed0c418fca5619b71d37c1ed7f52323ab89251561500
title: Data Manipulation Language
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-dev/references/v69.0/apex/data/dml/langcon-apex-dml.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/langcon-apex-dml.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e5f7231e646e9ecbb210540bc2c48569c74d3ddd4a3a5b8b59aff1157e069b34
products:
  - Salesforce Platform
---

# Data Manipulation Language

Apex enables you to insert, update, delete or restore data in the database. DML operations allow you to modify records one at a time or in batches.

- **[How DML Works](https://developer.salesforce.com/docs/platform/apex-dev/references/dml/langcon-apex-dml-examples.md)**

- **[Adding and Retrieving Data With DML](https://developer.salesforce.com/docs/platform/apex-dev/references/dml/langcon-apex-dml-section.md)**


    Apex is tightly integrated with the Lightning Platform persistence layer. Records in the database can be inserted and manipulated through Apex directly using simple statements. The language in Apex that allows you to add and manage records in the database is the Data Manipulation Language (DML). In contrast to the SOQL language, which is used for read operations (querying records), DML is used for write operations.

- **[DML Statements vs. Database Class Methods](https://developer.salesforce.com/docs/platform/apex-dev/references/dml/langcon-apex-dml-database.md)**


    Apex offers two ways to perform DML operations: using DML statements or Database class methods. This provides flexibility in how you perform data operations. DML statements are more straightforward to use and result in exceptions that you can handle in your code.

- **[DML Operations As Atomic Transactions](https://developer.salesforce.com/docs/platform/apex-dev/references/dml/langcon-apex-dml-transactions.md)**

- **[DML Operations](https://developer.salesforce.com/docs/platform/apex-dev/references/dml/langcon-apex-dml-operations.md)**


    Using DML, you can insert new records and commit them to the database. You can also update the field values of existing records.

- **[Exception Handling](https://developer.salesforce.com/docs/platform/apex-dev/references/dml/langcon-apex-dml-exception-handling.md)**

- **[More About DML](https://developer.salesforce.com/docs/platform/apex-dev/references/dml/langcon-apex-dml-database-more.md)**


    Here are some things you may want to know about using Data Manipulation Language.

- **[Locking Records](https://developer.salesforce.com/docs/platform/apex-dev/references/langcon-apex-locking-records.md)**


    When an sObject record is locked, no other client or user is allowed to make updates either through code or the Salesforce user interface. The client locking the records can perform logic on the records and make updates with the guarantee that the locked records won’t be changed by another client during the lock period.
