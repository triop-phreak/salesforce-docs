---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b2bc1d6372679f14730006e2e48afdc745e0978118bb0cfb011ad2f0025c1e6b
title: sObjects That Can’t Be Used Together in DML Operations
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-dev/references/v69.0/apex/reference/dml/apex-dml-non-mix-sobjects.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-dml-non-mix-sobjects.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a7839a39c18f47be5e97552bff835fd3372eaa01c89031c9098e5bdf62eadf8b
products:
  - Salesforce Platform
---

# sObjects That Can’t Be Used Together in DML Operations

DML operations on certain sObjects, sometimes referred to as setup objects, can’t be mixed with DML on non-setup sObjects in the same transaction. This restriction exists because some sObjects affect the user’s access to records in the org. You must insert or update these types of sObjects in a different transaction to prevent operations from happening with incorrect access-level permissions. For example, you can’t update an account and a user role in a single transaction.

Don’t include more than one of these sObjects in the same transaction when performing DML operations or when using the Metadata API.

These sObjects also can't be used with the [@IsTest (IsParallel=true)](https://developer.salesforce.com/docs/platform/apex-dev/classes/apex-classes-annotation-istest.md#istestisparalleltrue-annotation) annotation. Split such operations into separate transactions.

**note:** This list includes sObjects that cannot be used together in the same DML transaction, but is not an exhaustive list.

- AuthSession
- ContentWorkspace
- FieldPermissions
- ForecastingShare
- Group

  You can only insert and update a group in a transaction with other sObjects. Other DML operations aren’t allowed.

- GroupMember

  **note:** With legacy Apex code saved using Salesforce API version 14.0 and earlier, you can insert and update a group member with other sObjects in the same transaction.

- ObjectPermissions
- ObjectTerritory2AssignmentRule
- ObjectTerritory2AssignmentRuleItem
- PermissionSet
- PermissionSetAssignment
- QueueSObject
- RuleTerritory2Association
- SetupEntityAccess
- Territory
- Territory2
- Territory2Model
- User

  You can insert a user in a transaction with other sObjects in Apex code saved using Salesforce API version 14.0 and earlier.

  You can insert a user in a transaction with other sObjects in Apex code saved using Salesforce API version 15.0 and later when `UserRoleId` is specified as null.

  You can update a user in a transaction with other sObjects in Apex code saved using Salesforce API version 14.0 and earlier

  You can update a user in a transaction with other sObjects in Apex code saved using Salesforce API version 15.0 and later when the user isn’t included in a [Lightning Sync](https://help.salesforce.com/articleView?id=lightning_sync_admin_overview.htm) or [Einstein Activity Capture](https://help.salesforce.com/s/articleView?id=sales.einstein_sales_aac.htm&type=5) configuration (either active or inactive) and the following fields aren’t updated:

  - `UserRoleId`
  - `IsActive`
  - `ForecastEnabled`
  - `IsPortalEnabled`
  - `Username`
  - `ProfileId`

- UserPackageLicense
- UserRole
- UserTerritory
- UserTerritory2Association

If you're using a Visualforce page with a custom controller, you can't mix sObject types with any of these special sObjects within a single request or action. However, you can perform DML operations on these different types of sObjects in subsequent requests. For example, you can create an account with a save button, and then create a user with a non-null role with a submit button.

You can perform DML operations on more than one type of sObject in a single class using the following process:

1.  Create a method that performs a DML operation on one type of sObject.
2.  Create a second method that uses the [`future`](https://developer.salesforce.com/docs/platform/apex-dev/classes/apex-classes-annotation-future.md) annotation to manipulate a second sObject type.

This process is demonstrated in the example in the next section.

## Example: Using a Future Method to Perform Mixed DML Operations

This example shows how to perform mixed DML operations by using a future method to perform a DML operation on the User object.



```apex
public with sharing class MixedDMLFuture {
    public static void useFutureMethod() {
        // First DML operation
        Account a = new Account(Name='Acme');
        insert as system a;

        // This next operation (insert a user with a role)
        // can't be mixed with the previous insert unless
        // it is within a future method.
        // Call future method to insert a user with a role.
        Util.insertUserWithRole(
            'mruiz@awcomputing.com', 'mruiz',
            'mruiz@awcomputing.com', 'Ruiz');
    }
}
```



```apex
public with sharing class Util {
    @future
    public static void insertUserWithRole(
        String uname, String al, String em, String lname) {

        Profile p = [SELECT Id FROM Profile WHERE Name='Standard User' WITH SYSTEM_MODE];
        UserRole r = [SELECT Id FROM UserRole WHERE Name='COO' WITH SYSTEM_MODE];
        // Create new user with a non-null user role ID
        User u = new User(alias = al, email=em,
            emailencodingkey='UTF-8', lastname=lname,
            languagelocalekey='en_US',
            localesidkey='en_US', profileid = p.Id, userroleid = r.Id,
            timezonesidkey='America/Los_Angeles',
            username=uname);
        insert as system u;
    }
}
```

- **[Mixed DML Operations in Test Methods](https://developer.salesforce.com/docs/platform/apex-dev/references/dml/apex-dml-non-mix-sobjects-test-methods.md)**


    Test methods allow for performing mixed Data Manipulation Language (DML) operations that include both setup sObjects and other sObjects if the code that performs the DML operations is enclosed within `System.runAs` method blocks. You can also perform DML in an asynchronous job that your test method calls. These techniques enable you, for example, to create a user with a role and other sObjects in the same test.
