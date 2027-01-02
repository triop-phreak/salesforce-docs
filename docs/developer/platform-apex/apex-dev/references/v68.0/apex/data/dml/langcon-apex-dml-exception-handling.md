---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f6760a3594556eb408de638a6b0d41e48a10956ecdb1429f2bd5a3ca7b1cd0c4
title: Exception Handling
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-dev/references/v68.0/apex/data/dml/langcon-apex-dml-exception-handling.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/langcon-apex-dml-exception-handling.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 035f80e812c5722021c90c1577b64b4e7a11ff67b059ce5fcf4bad6dbf498975
products:
  - Salesforce Platform
---

# Exception Handling

DML statements return run-time exceptions if something went wrong in the database during the execution of the DML operations. You can handle the exceptions in your code by wrapping your DML statements within try-catch blocks. The following example includes the `insert` DML statement inside a try-catch block.



```apex
Account a = new Account(Name='Acme');
try {
    insert as user a;
} catch(DmlException e) {
    // Process exception here
}
```

- **[Database Class Method Result Objects](https://developer.salesforce.com/docs/platform/apex-dev/references/dml/langcon-apex-dml-database-result-classes.md)**

- **[Returned Database Errors](https://developer.salesforce.com/docs/platform/apex-dev/references/dml/langcon-apex-dml-database-error.md)**
