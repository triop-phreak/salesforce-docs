---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8a0f6f11fe36dd913270ab4c9b3806603779d3b7f477cce25fa2b2ef95230261
title: Describing sObjects Using Schema Method
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-dev/references/v68.0/apex/dynamic/apex-dynamic-describesobject.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-dynamic-describesobject.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5416d42c7963701a9fca47bead9ffef0f75081ce8107c670a10bd9110b221ebd
products:
  - Salesforce Platform
---

# Describing sObjects Using Schema Method

As an alternative to using tokens, you can describe sObjects by calling the `describeSObjects` Schema method and passing one or more sObject type names for the sObjects you want to describe.

This example gets describe metadata information for two sObject types—The Account standard object and the Merchandise\_\_c custom object. After obtaining the describe result for each sObject, this example writes the returned information to the debug output, such as the sObject label, number of fields, whether it is a custom object or not, and the number of child relationships.



```apex
// sObject types to describe
String[] types = new String[]{'Account','Merchandise__c'};

// Make the describe call
Schema.DescribeSobjectResult[] results = Schema.describeSObjects(types);

System.debug('Got describe information for ' + results.size() + ' sObjects.');

// For each returned result, get some info
for(Schema.DescribeSobjectResult res : results) {
    System.debug('sObject Label: ' + res.getLabel());
    System.debug('Number of fields: ' + res.fields.getMap().size());
    System.debug(res.isCustom() ? 'This is a custom object.' : 'This is a standard object.');
    // Get child relationships
    Schema.ChildRelationship[] rels = res.getChildRelationships();
    if (rels.size() > 0) {
        System.debug(res.getName() + ' has ' + rels.size() + ' child relationships.');
    }
}
```

**See Also**

- [DescribeSObjectResult.fields()](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_sobject_describe.htm)
- [DescribeSObjectResult.fieldsets()](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_sobject_describe.htm)
