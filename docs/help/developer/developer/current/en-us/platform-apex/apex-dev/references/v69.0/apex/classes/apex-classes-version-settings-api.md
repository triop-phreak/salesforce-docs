---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 371b46d43d5c370f5edb3a97d06abf8e5302b566e2eb429471c72bf6e612867f
title: Setting the Salesforce API Version for Classes and Triggers
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-dev/references/v69.0/apex/classes/apex-classes-version-settings-api.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-classes-version-settings-api.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 11055859bb524b3bb68687c33547759fdccab9ab8a59d219b2501f8211184408
products:
  - Salesforce Platform
---

# Setting the Salesforce API Version for Classes and Triggers

To set the Salesforce API and Apex version for a class or trigger:

1.  Edit either a class or trigger, and click **Version Settings**.
2.  Select the `Version` of the Salesforce API. This version is also the version of Apex associated with the class or trigger.
3.  Click **Save**.

If you pass an object as a parameter in a method call from one Apex class, C1, to another class, C2, and C2 has different fields exposed due to the Salesforce API version setting, the fields in the objects are controlled by the version settings of C2.

In this example, the `Categories` field is set to `null` after calling the `insertIdea` method in class C2 from a method in the test class C1, because the `Categories` field isn’t available in version 13.0 of the API.

The first class is saved using Salesforce API version 13.0:



```apex
// This class is saved using Salesforce API version 13.0
// Version 13.0 does not include the Idea.categories field
public with sharing class C2 {
    public Idea insertIdea(Idea a) {
        insert as user a; // category field set to null on insert

        // retrieve the new idea
        Idea insertedIdea = [SELECT title FROM Idea WHERE Id =:a.Id WITH USER_MODE];

        return insertedIdea;
    }
}
```

The following class is saved using Salesforce API version 16.0:



```apex
@IsTest
// This class is bound to API version 16.0 by Version Settings
private with sharing class C1 {
    @IsTest
    static void testC2Method() {
        Idea i = new Idea();
        i.CommunityId = '09aD000000004YCIAY';
        i.Title = 'Testing Version Settings';
        i.Body = 'Categories field is included in API version 16.0';
        i.Categories = 'test';

        C2 c2 = new C2();
        Idea returnedIdea = c2.insertIdea(i);
        // retrieve the new idea
        Idea ideaMoreFields = [SELECT title, categories FROM Idea
             WHERE Id = :returnedIdea.Id WITH USER_MODE];

        // assert that the categories field from the object created
        // in this class is not null
        Assert.isNotNull(i.Categories);
        // assert that the categories field created in C2 is null
        Assert.isNull(ideaMoreFields.Categories);
    }
}
```
