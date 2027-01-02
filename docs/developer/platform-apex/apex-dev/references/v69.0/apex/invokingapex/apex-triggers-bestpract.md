---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 47fb15ceb5354336578acf3f6c6e27be6f620a735eaaddb9e4b1c7bc86abdfff
title: Trigger and Bulk Request Best Practices
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-dev/references/v69.0/apex/invokingapex/apex-triggers-bestpract.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-triggers-bestpract.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 40cb367dd34044beb2f26f268d04af7eba260e0ad679e27356fca1f663e730d4
products:
  - Salesforce Platform
---

# Trigger and Bulk Request Best Practices

A common development pitfall is the assumption that trigger invocations never include more than one record. Apex triggers are optimized to operate in bulk, which, by definition, requires developers to write logic that supports bulk operations.

This is an example of a flawed programming pattern. It assumes that only one record is pulled in during a trigger invocation. While this might support most user interface events, it does not support bulk operations invoked through SOAP API or Visualforce.



```apex
trigger MileageTrigger on Mileage__c (before insert, before update) {
   User c = [SELECT Id FROM User WHERE Mileageid__c = :Trigger.new[0].Id WITH USER_MODE];
}

```

This is another example of a flawed programming pattern. It assumes that fewer than 100 records are in scope during a trigger invocation. If more than 100 queries are issued, the trigger would exceed the SOQL query limit.



```apex
trigger MileageTrigger on Mileage__c (before insert, before update) {
   for(Mileage__c m : Trigger.new){
      User c = [SELECT Id FROM user WHERE Mileageid__c = :m.Id WITH USER_MODE];
   }
}

```

For more information on governor limits, see [Execution Governors and Limits](https://developer.salesforce.com/docs/platform/apex-dev/references/limits/apex-gov-limits.md).

This example demonstrates the correct pattern to support the bulk nature of triggers while respecting the governor limits:



```apex
trigger MileageTrigger on Mileage__c (before update) {
   Set<Id> ids = Trigger.newMap.keySet();
   List<User> c = [SELECT Id FROM user WHERE mileageid__c in :ids WITH USER_MODE];
}

```

This pattern respects the bulk nature of the trigger by passing the `Trigger.new` collection to a set, then using the set in a single SOQL query. This pattern captures all incoming records within the request while limiting the number of SOQL queries.

## Best Practices for Designing Bulk Programs

The following are the best practices for this design pattern:

- Minimize the number of data manipulation language (DML) operations by adding records to collections and performing DML operations against these collections.
- Minimize the number of SOQL statements by preprocessing records and generating sets, which can be placed in single SOQL statement used with the `IN` clause.

**See Also**

- [Developing Code in the Cloud](https://developer.salesforce.com/docs/platform/apex-dev/references/intro/apex-intro-apex-limitation.md)
