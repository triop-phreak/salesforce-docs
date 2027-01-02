---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 11412b59bcfd28c213cf1549be1334ac554ba446ca3981e74683a55eeaa695f7
title: AccountCreator Interface
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-chatteranswers/accountcreator/apex-interface-chatteranswers-accountcreator.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-interface-chatteranswers-accountcreator.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 60a0877afca44e1e5175c51f973a01d868562f7c2e3467580dbd53df6308401d
products:
  - Salesforce Platform
---

# AccountCreator Interface

Creates Account records that will be associated with Chatter Answers users.

## Namespace

[ChatterAnswers](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-chatteranswers.md)

## Usage

The `ChatterAnswers.AccountCreator` is specified in the `registrationClassName` attribute of a `chatteranswers:registration` Visualforce component. This interface is called by Chatter Answers and allows for custom creation of Account records used for portal users.

To implement the `ChatterAnswers.AccountCreator` interface, you must first declare a class with the `implements` keyword as follows:


```apex
public with sharing class ChatterAnswersRegistration implements ChatterAnswers.AccountCreator {
```

Next, your class must provide an implementation for the following method:


```apex
public String createAccount(String firstname, String lastname, Id siteAdminId) {
    // Your code here
}
```

The implemented method must be declared as `global` or `public`.

-   **[AccountCreator Methods](#accountcreator-methods)**  

-   **[AccountCreator Example Implementation](#accountcreator-example-implementation)**  


## AccountCreator Methods

The following are methods for `AccountCreator`.

-   **[createAccount(firstName, lastName, siteAdminId)](#createaccountfirstname-lastname-siteadminid)**  


    Accepts basic user information and creates an Account record. The implementation of this method returns the account ID.


### createAccount(firstName, lastName, siteAdminId)

Accepts basic user information and creates an Account record. The implementation of this method returns the account ID.

#### Signature

`public String createAccount(String firstName, String lastName, Id siteAdminId)`



#### Parameters

-   **_firstName_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    The first name of the user who is registering.

-   **_lastName_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    The last name of the user who is registering.

-   **_siteAdminId_**:

    Type: [ID](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/id/apex-methods-system-id.md#id-class)

    The user ID of the Site administrator, used for notification if any exceptions occur.


#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

## AccountCreator Example Implementation

This is an example implementation of the `ChatterAnswers.AccountCreator` interface. The `createAccount` method implementation accepts user information and creates an Account record. The method returns a String value for the Account ID.


```apex
public with sharing class ChatterAnswersRegistration implements ChatterAnswers.AccountCreator {
    public String createAccount(String firstname, String lastname, Id siteAdminId) {
         Account a = new Account(name = firstname + ' ' + lastname, ownerId = siteAdminId);
         insert as user a;
         return a.Id;
    }
}
```

This example tests the code above.


```apex
@IsTest
private with sharing class ChatterAnswersCreateAccountTest {
    @IsTest
    static void validateAccountCreation() {
        User[] user = [SELECT Id, Firstname, Lastname from User WHERE UserType='Standard' WITH USER_MODE];
        if (user.size() == 0) { return; }
        String firstName = user[0].FirstName; 
        String lastName = user[0].LastName; 
        String userId = user[0].Id;
        String accountId = new ChatterAnswersRegistration().createAccount(firstName, lastName, userId);
        Account acct = [SELECT name, ownerId from Account where Id =: accountId WITH USER_MODE];
        Assert.areEqual(firstName + ' ' + lastName, acct.name);
        Assert.areEqual(userId, acct.ownerId);
  }
}
```

