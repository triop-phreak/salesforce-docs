---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0c2b333524cd04224824a8173cf295b7be9ba880e437b09b06fd7c0b93f58403
title: Understanding Foreign Key and Parent-Child Relationship SOQL Queries
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-dev/references/v68.0/apex/data/soql/langcon-apex-soql-foreign-key.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/langcon-apex-soql-foreign-key.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cc405c56812ad06157f0ed7998bd3247cc0b0c1f7eeed3bdbd4cc07fd4bfb920
products:
  - Salesforce Platform
---

# Understanding Foreign Key and Parent-Child Relationship SOQL Queries

The `SELECT` statement of a SOQL query can be any valid SOQL statement, including foreign key and parent-child record joins. If foreign key joins are included, the resulting sObjects can be referenced using normal field notation. For example:



```apex
System.debug([SELECT Account.Name FROM Contact
              WHERE FirstName = 'Caroline' WITH USER_MODE].Account.Name);
```

Additionally, parent-child relationships in sObjects act as SOQL queries as well. For example:



```apex
for (Account a : [SELECT Id, Name, (SELECT LastName FROM Contacts)
                  FROM Account
                  WHERE Name = 'Acme'
                  WITH USER_MODE]) {
     Contact[] cons = a.Contacts;
}

//The following example also works because we limit to only 1 contact
for (Account a : [SELECT Id, Name, (SELECT LastName FROM Contacts WITH USER_MODE LIMIT 1)
                  FROM Account
                  WHERE Name = 'testAgg']) {
     Contact c = a.Contacts;
}
```
