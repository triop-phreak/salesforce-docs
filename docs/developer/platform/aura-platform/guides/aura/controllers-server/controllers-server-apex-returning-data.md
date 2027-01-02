---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c62f125f3873d862ccf3f50c9144ba4b91df8539d776e86782d64da42d84e3a3
title: Returning Data from an Apex Server-Side Controller
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/aura-platform/guides/aura/controllers-server/controllers-server-apex-returning-data.md
canonical_url: https://developer.salesforce.com/docs/platform/aura-platform/guide/controllers-server-apex-returning-data.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 138f815c214a85498311224fbd91932d270a4b000419955525d2ef9938c4f999
products:
  - Salesforce Platform
---

# Returning Data from an Apex Server-Side Controller

Return results from a server-side controller to a client-side controller using the `return` statement. Results data must be serializable into JSON format.

Return data types can be any of the following.

-   Simple—String, Integer, and so on. See [Basic Types](https://developer.salesforce.com/docs/platform/aura-platform/ref/ref-attr-types-basic.md) for details.
-   sObject—standard and custom sObjects are both supported. See [Standard and Custom Object Types](https://developer.salesforce.com/docs/platform/aura-platform/ref/ref-attr-types-object-salesforce.md).
-   Apex—an instance of an Apex class. See [Custom Apex Class Types](https://developer.salesforce.com/docs/platform/aura-platform/ref/ref-attr-types-apex.md). You can’t use an Apex inner class as a return value for an Apex method that's called by an Aura component.
-   Collection—a collection of any of the other types. See [Collection Types](https://developer.salesforce.com/docs/platform/aura-platform/ref/ref-attr-types-collection.md).

## Returning Apex Objects

Here’s an example of a controller that returns a collection of custom Apex objects.

```apex
public with sharing class SimpleAccountController {
    
    @AuraEnabled
    public static List<SimpleAccount> getAccounts() {

        // Perform isAccessible() check here
		
        // SimpleAccount is a simple "wrapper" Apex class for transport
        List<SimpleAccount> simpleAccounts = new List<SimpleAccount>();

        List<Account> accounts = [SELECT Id, Name, Phone FROM Account LIMIT 5];
        for (Account acct : accounts) {
            simpleAccounts.add(new SimpleAccount(acct.Id, acct.Name, acct.Phone));
        }
        
        return simpleAccounts;
    }
}
```

When an instance of an Apex class is returned from a server-side action, the framework serializes the return data into JSON format. Only the values of `public` instance properties and methods annotated with `@AuraEnabled` are serialized and returned.

These Apex data types are serialized from `@AuraEnabled` properties and methods. They are supported as Aura component attributes.

-   Primitive types except for BLOB
-   Objects
-   sObjects
-   Lists and Maps if they hold elements of a supported type

For example, here’s a wrapper Apex class that contains a few details for an account record. This class is used to package a few details of an account record in a serializable format.

```apex
public class SimpleAccount {
    
    @AuraEnabled public String Id { get; set; }
    @AuraEnabled public String Name { get; set; }
    public String Phone { get; set; }
    
    // Trivial constructor, for server-side Apex -> client-side JavaScript
    public SimpleAccount(String id, String name, String phone) {
        this.Id = id;
        this.Name = name;
        this.Phone = phone;
    }
    
    // Default, no-arg constructor, for client-side -> server-side
    public SimpleAccount() {}
    
}
```

When returned from a remote Apex controller action, the Id and Name properties are defined on the client-side. However, because it doesn’t have the `@AuraEnabled` annotation, the Phone property isn’t serialized on the server side, and isn’t returned as part of the result data.

**note:** Standard Apex limits, such as the maximum number of records retrieved by SOQL queries, apply when returning data from a server-side controller. See [Execution Governors and Limits](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_gov_limits.htm) in the *Apex Developer Guide*.

**See Also**  


-   [AuraEnabled Annotation](https://developer.salesforce.com/docs/platform/aura-platform/guide/controllers-server-apex-auraenabled-annotation.md)
-   [Custom Apex Class Types](https://developer.salesforce.com/docs/platform/aura-platform/ref/ref-attr-types-apex.md)
-   [Calling a Server-Side Action](https://developer.salesforce.com/docs/platform/aura-platform/guide/controllers-server-actions-call.md)

