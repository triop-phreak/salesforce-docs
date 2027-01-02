---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c1cd42b8d99ac00e93fdc281264e746fd3e2db06e42c36b95926d9a8faf48ffd
title: DML Operations As Atomic Transactions
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-dev/references/v68.0/apex/data/dml/langcon-apex-dml-transactions.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/langcon-apex-dml-transactions.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 385fcbffcac4066a626227adfd6ede7814a6c8f1a00f3920cc3af44c84065def
products:
  - Salesforce Platform
---

# DML Operations As Atomic Transactions

DML operations execute within a transaction. All DML operations in a transaction either complete successfully, or if an error occurs in one operation, the entire transaction is rolled back and no data is committed to the database. The boundary of a transaction can be a trigger, a class method, an anonymous block of code, an Apex page, or a custom Web service method.

All operations that occur inside the transaction boundary represent a single unit of operations. This also applies to calls that are made from the transaction boundary to external code, such as classes or triggers that get fired as a result of the code running in the transaction boundary. For example, consider the following chain of operations: a custom Apex Web service method calls a method in a class that performs some DML operations. In this case, all changes are committed to the database only after all operations in the transaction finish executing and don’t cause any errors. If an error occurs in any of the intermediate steps, all database changes are rolled back and the transaction isn’t committed.
