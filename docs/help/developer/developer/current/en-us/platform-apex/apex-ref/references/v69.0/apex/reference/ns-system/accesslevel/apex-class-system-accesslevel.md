---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5f623b371b87cd0e8326b42b8ebf68a2f8ebc8b45e81ca6d57de1c44a5eb0b20
title: AccessLevel Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-system/accesslevel/apex-class-system-accesslevel.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-system-accesslevel.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 94e3ca1d10f4bc36ee26746741e7411524ccf3dfb4ee2c32590f123b4355695d
products:
  - Salesforce Platform
---



# AccessLevel Class

Defines the different modes, such as system or user mode, that Apex database operations execute in.

## Namespace

[System](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-system.md)

## Usage

By default, Apex code runs in user mode, which means that the current user’s object permissions, field-level security, and sharing rules are enforced. You can set a specific DML method to system mode, where the object and field-level permissions of the current user are ignored, and the record sharing rules are controlled by the [class sharing keywords](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-classes-keywords-sharing.html).

Many of the DML methods of the `System.Database` and `System.Search` classes include an `accessLevel` parameter to specify the execution mode.

## Example

If the user running this Apex code doesn't have write access to the Account object, the `Database.insert()` method returns an error.



```apex
List<Account> toInsert = new List<Account>{new Account(Name = 'Exciting New Account')};

List<Database.SaveResult> sr = Database.insert(toInsert, AccessLevel.USER_MODE);

```

In contrast, this example shows the method running in system mode. The success of the insert doesn't depend on whether the user running the Apex code has create access to the Account object.



```apex
List<Account> toInsert = new List<Account>{new Account(Name = 'Exciting New Account')};

List<Database.SaveResult> sr = Database.insert(toInsert, AccessLevel.SYSTEM_MODE);

```

- **[AccessLevel Methods](#accesslevel-methods)**

- **[AccessLevel Properties](#accesslevel-properties)**

## AccessLevel Methods

The following are methods for `AccessLevel`.

- **[withPermissionSetId(permissionSetId) (Developer Preview)](#withpermissionsetidpermissionsetid-developer-preview)**


    Supports database and search operations to be run with permissions specified in a permission set. Apex enforces field-level security (FLS) and object permissions as per the specified permission set, in addition to the running user’s permissions.

### `withPermissionSetId(permissionSetId) (Developer Preview)`

Supports database and search operations to be run with permissions specified in a permission set. Apex enforces field-level security (FLS) and object permissions as per the specified permission set, in addition to the running user’s permissions.

**note:** Feature is available as a developer preview. Feature isn’t generally available unless or until Salesforce announces its general availability in documentation or in press releases or public statements. All commands, parameters, and other features are subject to change or deprecation at any time, with or without notice. Don’t implement functionality developed with these commands or tools in a production environment. You can provide feedback and suggestions for the “Permission Sets with User Mode” feature in the [Trailblazer Community](https://trailhead.salesforce.com/trailblazer-community/groups/0F94S000000GvrW).

This feature is available in scratch orgs where the `ApexUserModeWithPermset` feature is enabled. If the feature isn’t enabled, Apex code with this feature can be compiled but not executed.

#### Signature

`public System.AccessLevel withPermissionSetId(String permissionSetId)`


#### Parameters

- **_permissionSetId_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/string/apex-methods-system-string.md#string-class) Permissions in the specified permission set are enforced while running user-mode DML operations, in addition to the running user’s permissions.

#### Return Value

Type: [Access Level Class](#accesslevel-class)

#### Example

This example runs the `AccessLevel.withPermissionSetId()` method with the specified permission set and inserts a custom object.



```apex
@IsTest
public with sharing class ElevateUserModeOperations_Test {
    @IsTest
    static void objectCreatePermViaPermissionSet() {
        Profile p = [SELECT Id FROM Profile WHERE Name='Minimum Access - Salesforce' WITH USER_MODE];
        User u = new User(Alias = 'standt', Email='standarduser@testorg.com',
            EmailEncodingKey='UTF-8', LastName='Testing', LanguageLocaleKey='en_US',
            LocaleSidKey='en_US', ProfileId = p.Id,
            TimeZoneSidKey='America/Los_Angeles',
            UserName='standarduser' + DateTime.now().getTime() + '@testorg.com');

        System.runAs(u) {
            try {
                Database.insert(new Account(name='foo'), AccessLevel.USER_MODE);
                Assert.fail();
            } catch (SecurityException ex) {
                Assert.isTrue(ex.getMessage().contains('Account'));
            }
            //Get ID of previously created permission set named 'AllowCreateToAccount'
            Id permissionSetId = [SELECT Id FROM PermissionSet
                WHERE Name = 'AllowCreateToAccount' WITH USER_MODE LIMIT 1].Id;

            Database.insert(new Account(name='foo'), AccessLevel.USER_MODE.withPermissionSetId(permissionSetId));

            // The elevated access level in not persisted to subsequent operations
            try {
                Database.insert(new Account(name='foo2'), AccessLevel.USER_MODE);
                Assert.fail();
            } catch (SecurityException ex) {
                Assert.isTrue(ex.getMessage().contains('Account'));
            }

        }
    }
}

```

## AccessLevel Properties

The following are properties for `AccessLevel`.

- **[SYSTEM_MODE](#system_mode)**


    Execution mode in which the the object and field-level permissions of the current user are ignored, and the record sharing rules are controlled by the [class sharing keywords](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-classes-keywords-sharing.html).

- **[USER_MODE](#user_mode)**


    Execution mode in which the object permissions, field-level security, and sharing rules of the current user are enforced.

### `SYSTEM_MODE`

Execution mode in which the the object and field-level permissions of the current user are ignored, and the record sharing rules are controlled by the [class sharing keywords](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-classes-keywords-sharing.html).

#### Signature

`public System.AccessLevel SYSTEM_MODE {get;}`


#### Property Value

Type: System.AccessLevel

### `USER_MODE`

Execution mode in which the object permissions, field-level security, and sharing rules of the current user are enforced.

#### Signature

`public System.AccessLevel USER_MODE {get;}`


#### Property Value

Type: System.AccessLevel
