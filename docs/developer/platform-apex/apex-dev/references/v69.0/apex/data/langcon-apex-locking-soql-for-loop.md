---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 809aeb08f47ac54ce8902a3b3200f7f4a4fb943c7c8d86e32368dac7842eea8f
title: Locking in a SOQL For Loop
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-dev/references/v69.0/apex/data/langcon-apex-locking-soql-for-loop.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/langcon-apex-locking-soql-for-loop.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 003566e2936f4c0beae210fb69a22e695cc45d8da730d001811c1cf0f1eb363c
products:
  - Salesforce Platform
---

# Locking in a SOQL For Loop

The `FOR UPDATE` keywords can also be used within SOQL `for` loops. For example:



```apex
for (Account[] accts : [SELECT Id FROM Account
                        WITH USER_MODE FOR UPDATE]) {
    // Your code
}
```

As discussed in [SOQL For Loops](https://developer.salesforce.com/docs/platform/apex-dev/references/langcon/loops/langcon-apex-loops-for-soql.md), the example above corresponds internally to calls to the `query()` and `queryMore()` methods in the SOAP API.

Note that there is no `commit` statement. If your Apex trigger completes successfully, any database changes are automatically committed. If your Apex trigger does not complete successfully, any changes made to the database are rolled back.
