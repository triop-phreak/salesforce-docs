---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7221b65b56f2dd9d46729e6baaa106fb8f3ba6c5a8ecf38cf989831e6604a66e
title: Secure Apex Classes
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lwc/guides/apex/apex-security.md
canonical_url: https://developer.salesforce.com/docs/platform/lwc/guide/apex-security.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5ef05e08c761ecbaa4dbcd2960338ef9941424937b989cad5e70eac4e35aadc8
products:
  - Salesforce Platform
---
# Secure Apex Classes

In API version 67.0 and later, Apex runs in user mode by default, meaning that the current user’s permissions and field-level security (FLS) are enforced during code execution. To ignore the FLS and object permissions of the current user, you must explicitly set a database operation or query to run in system mode. Additionally, Apex classes enforce record sharing rules by default. If you don’t want to enforce sharing rules, then you must declare a class with the `without sharing` keyword.

**important:** In API version 66.0 and earlier, Apex runs in system mode by default, which means that it runs with substantially elevated permissions, acting as if the user had most permissions and all field- and object-level access granted. Because these security layers aren’t enforced like they are in the Salesforce UI, you must write code to enforce them. Otherwise, your components may inadvertently expose sensitive data that would normally be hidden from users in the Salesforce UI.

**tip:** To work with Salesforce records, we recommend using Lightning Data Service, which handles sharing rules, CRUD, and field-level security for you. See [Data Guidelines](https://developer.salesforce.com/docs/platform/lwc/data/data-guidelines.md).

## Grant User Access for Apex Classes

An authenticated or guest user can access an `@AuraEnabled` Apex method only when the user’s profile or an assigned permission set allows access to the Apex class.

For details on configuring user profile or permission set access to an Apex class, see [Class Security](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_classes_security.htm) in the _Apex Developer Guide_.

## Set Sharing Rules

An `@AuraEnabled` Apex class that doesn’t explicitly set `with sharing` or `without sharing`, or is defined with `inherited sharing`, uses a default or implicit value of `with sharing`. However, Salesforce recommends that you use keyword declarations on all your classes to make your code easier to maintain across API versions.

```apex
public with sharing class SharingClass {
    // Code here
}
```

To bypass sharing rules, you must explicitly declare the class as `without sharing`.

```apex
public without sharing class WithoutSharingClass {
    // Code here
}
```

The `with sharing` and `without sharing` keywords set record-level security. They don’t enforce object-level and field-level security.

## Set Object and Field Permissions (CRUD and FLS)

Apex database operations run in user mode by default. Database operations only ignore FLS and object permissions if you explicitly set them to run in system mode. However, Salesforce recommends setting an access mode on all database operations so that your code is easier to maintain across API versions.

### Set an Access Mode for SOQL and SOSL Queries

Use the `WITH USER_MODE` or `WITH SYSTEM_MODE` clauses for `SOQL SELECT` queries in Apex code, including subqueries and cross-object relationships.

For example, `getExpenses()` uses the `WITH USER_MODE` clause to enforce object-level and field-level permissions.

```apex
public with sharing class ExpenseController {
    // This method is recommended because it enforces FLS.
    @AuraEnabled
    public static List<ns__Expense__c> getExpenses() {
    // Query the object safely
    return [SELECT Id, Name, ns__Amount__c, 
            ns__Client__c, ns__Date__c,
            ns__Reimbursed__c, CreatedDate
            FROM ns__Expense__c 
            WITH USER_MODE];
    }
}
```

To bypass the current user’s FLS and object permissions, you must explicitly add the `WITH SYSTEM_MODE` clause to the SOQL query.

```apex 
List<Account> acc = [SELECT Id FROM Account WITH SYSTEM_MODE];
```

For more details, see [Set an Access Mode for Database Operations](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_classes_enforce_usermode.htm) in the _Apex Developer Guide_.

### Graceful Degradation with `stripInaccessible()`

For more graceful degradation on permissions errors, use the `stripInaccessible()` method to enforce field- and object-level data protection. This method strips the fields and relationship fields from query and subquery results that the user can’t access. You can find out if any fields were stripped and throw an `AuraHandledException` with a custom error message, if desired.

You can also use the method to remove inaccessible sObject fields before DML operations to avoid exceptions and to sanitize sObjects that have been deserialized from an untrusted source.

This example updates `ExpenseController` to use `stripInaccessible()` instead of the `WITH USER_MODE` SOQL clause. The results are the same but `stripInaccessible()` gives you the opportunity to gracefully degrade instead of failing on an access violation when using `WITH USER_MODE`.

```apex
public with sharing class ExpenseControllerStripped {

    @AuraEnabled
    public static List<ns__Expense__c> getExpenses() {
        // Query the object but don't use WITH USER_MODE
        List<ns__Expense__c> expenses =
            [SELECT Id, Name, ns__Amount__c, ns__Client__c, ns__Date__c,
                ns__Reimbursed__c, CreatedDate
                    FROM ns__Expense__c];

            // Strip fields that are not readable
            SObjectAccessDecision decision = Security.stripInaccessible(
                AccessType.READABLE,
                expenses);

            // Throw an exception if any data was stripped
            if (!decision.getModifiedIndexes().isEmpty()) {
                throw new AuraHandledException('Data was stripped');
            }

            return expenses;
    }
}
```

For more details and examples, see [Enforce Security with the stripInaccessible Method](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_classes_with_security_stripInaccessible.htm) in the _Apex Developer Guide_.

### Update Legacy Code Using `DescribeSObjectResult` and `DescribeFieldResult` Methods

Before the `WITH USER_MODE` clause and `stripInaccessible()` method were available, the only way to enforce object and field permissions was to check the current user’s access permission levels by calling the `Schema.DescribeSObjectResult` and `Schema.DescribeFieldResult` methods. Then, if a user has the necessary permissions, perform a specific DML operation or a query.

For example, you can call the `isAccessible`, `isCreateable`, or `isUpdateable` methods of `Schema.DescribeSObjectResult` to verify whether the current user has read, create, or update access to an `sObject`, respectively. Similarly, `Schema.DescribeFieldResult` exposes access control methods that you can call to check the current user’s read, create, or update access for a field.

This example uses the describe result methods. This approach requires many more lines of boilerplate code so we recommend using the `WITH USER_MODE` clause or `stripInaccessible()` method instead.

```apex
public with sharing class ExpenseControllerLegacy {
    @AuraEnabled
    public static List<ns__Expense__c> getExpenses() {
        String [] expenseAccessFields = new String [] {'Id',
                                                        'Name',
                                                        'ns__Amount__c',
                                                        'ns__Client__c',
                                                        'ns__Date__c',
                                                        'ns__Reimbursed__c',
                                                        'CreatedDate'
                                                        };


    // Obtain the field name/token map for the Expense object
    Map<String,Schema.SObjectField> m = Schema.SObjectType.ns__Expense__c.fields.getMap();

    for (String fieldToCheck : expenseAccessFields) {

        // Call getDescribe to check if the user has access to view field
        if (!m.get(fieldToCheck).getDescribe().isAccessible()) {

            // Pass error to client
            throw new System.NoAccessException();
        }
    }

    // Query the object safely
    return [SELECT Id, Name, ns__Amount__c, ns__Client__c, ns__Date__c,
            ns__Reimbursed__c, CreatedDate FROM ns__Expense__c];
    }
}
```
For more details and examples, see [Enforce Security with Field and SObject Describe Methods](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_classes_field_object_describe.htm) in the _Apex Developer Guide_.

**See Also**

- [_Apex Developer Guide_: Enforcing Sharing Rules](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_security_sharing_rules.htm)
- [_Apex Developer Guide_: Enforcing Object and Field Permissions](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_classes_perms_enforcing.htm)
- [_Apex Developer Guide_: Using the with sharing, without sharing, and inherited sharing Keywords](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_classes_keywords_sharing.htm)
- [_Secure Coding Guide_: Lightning Security](https://developer.salesforce.com/docs/atlas.en-us.secure_coding_guide.meta/secure_coding_guide/secure_coding_lightning_security.htm)
