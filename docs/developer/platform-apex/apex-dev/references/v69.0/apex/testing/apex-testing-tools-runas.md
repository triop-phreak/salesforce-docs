---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9abb98d1f15c01d27aed484efb8f7796bbada35a345dc25326973f982a9f59d3
title: Using the runAs Method
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-dev/references/v69.0/apex/testing/apex-testing-tools-runas.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-testing-tools-runas.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a743476b49d6ba414d12ce915508904e4f8786f988d33743f8f782b1fdfe6600
products:
  - Salesforce Platform
---

# Using the runAs Method

Generally, all Apex code runs in user mode, where the object-level and field-level permissions of the current user are enforced. With the System method `runAs`, you can write test methods that change the user context to an existing user or a new user. Then that user’s sharing rules and object-level and field-level permissions are enforced.

**note:** The user’s sharing rules and object-level and field-level permissions are enforced within a `runAs` block, regardless of the sharing mode (`with sharing` or `without sharing`) of the test class.

If a user-defined method is called in the `runAs` block, the sharing mode enforced is that of the class where the method is defined, not the test class.

You can use `runAs` only in test methods. The original current user context is started again after all `runAs` test methods complete.

The `runAs` method ignores user license limits. You can create users with `runAs` even if your organization has no additional user licenses.

**note:** Every call to `runAs` counts against the total number of DML statements issued in the process.

In the following example, a new test user is created, then code is run as that user, with that user's record sharing access:



```apex
@IsTest
private with sharing class TestRunAs {
    @IsTest
    public static void testRunAs() {
        // Setup test data
        // Create a unique UserName
        String uniqueUserName = 'standarduser' + DateTime.now().getTime() + '@testorg.com';
        // This code runs as the system user
        Profile p = [SELECT Id FROM Profile WHERE Name='Standard User' WITH USER_MODE];
        User u = new User(Alias = 'standt', Email='standarduser@testorg.com',
        EmailEncodingKey='UTF-8', LastName='Testing', LanguageLocaleKey='en_US',
        LocaleSidKey='en_US', ProfileId = p.Id,
        TimeZoneSidKey='America/Los_Angeles',
         UserName=uniqueUserName);

        System.runAs(u) {
              // The following code runs as user 'u'
              System.debug('Current User: ' + UserInfo.getUserName());
              System.debug('Current Profile: ' + UserInfo.getProfileId());
          }
    }
}
```

You can nest more than one `runAs` method. For example:



```apex
@IsTest
private with sharing class TestRunAs2 {

    @IsTest
    public static void test2() {

      Profile p = [SELECT Id FROM Profile WHERE Name='Standard User' WITH USER_MODE];
      User u2 = new User(Alias = 'newUser', Email='newuser@testorg.com',
         EmailEncodingKey='UTF-8', LastName='Testing', LanguageLocaleKey='en_US',
         LocaleSidKey='en_US', ProfileId = p.Id,
         TimeZoneSidKey='America/Los_Angeles', UserName='newuser@testorg.com');

      System.runAs(u2) {
         // The following code runs as user u2.
         System.debug('Current User: ' + UserInfo.getUserName());
         System.debug('Current Profile: ' + UserInfo.getProfileId());

         // The following code runs as user u3.
         User u3 = [SELECT Id FROM User WHERE UserName='newuser@testorg.com' WITH USER_MODE];
         System.runAs(u3) {
            System.debug('Current User: ' + UserInfo.getUserName());
            System.debug('Current Profile: ' + UserInfo.getProfileId());
         }

         // Any additional code here would run as user u2.
      }
   }
}
```

## Other Uses of `runAs`

You can also use the `runAs` method to perform mixed DML operations in your test by enclosing the DML operations within the `runAs` block. In this way, you bypass the mixed DML error that is otherwise returned when inserting or updating setup objects together with other sObjects. See [sObjects That Cannot Be Used Together in DML Operations](https://developer.salesforce.com/docs/platform/apex-dev/references/reference/dml/apex-dml-non-mix-sobjects.md#sobjects-that-cant-be-used-together-in-dml-operations).

There’s another overload of the `runAs` method (`runAs(System.Version)`) that takes a package version as an argument. This method causes the code of a specific version of a managed package to be used. For information on using the `runAs` method and specifying a package version context, see [Testing Behavior in Package Versions](https://developer.salesforce.com/docs/platform/apex-dev/references/manpkgs/apex-manpkgs-behavior-testing.md).

**See Also**

- [Enforce Sharing Rules](https://developer.salesforce.com/docs/platform/apex-dev/references/classes/apex-security-sharing-rules.md)
- [Enforce Object and Field Permissions](https://developer.salesforce.com/docs/platform/apex-dev/references/classes/apex-classes-perms-enforcing.md)
- [_Apex Reference Guide_: System.runAs(userSObject)](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_system.htm#apex_System_System_runAs_2)
