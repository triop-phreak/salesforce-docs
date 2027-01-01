---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: e39278eb26d011aa50369f1f0d65ddd16d78a083e3131464fbbaf7f153c68589
title: |-
  Common Test Utility Classes for Test Data
      Creation
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexcode/apex_testing_utility_classes.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_testing_utility_classes.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: d200d89cd9c8a68edc14c99f9878ce9e1d81cf5ce208d5bd044a02c127dc0f53
description: Common test utility classes are public test classes that contain reusable code for test data creation.
---
# Common Test Utility Classes for Test Data Creation

Common test utility classes are public test classes that contain reusable code for test data creation.

Public test utility classes are defined with the IsTest annotation, and as such, are excluded from the organization code size limit and execute in test context. They can be called by test methods but not by non-test code.

The methods in the public test utility class are defined the same way methods are in non-test classes. They can take parameters and can return a value. The methods must be declared as public or global to be visible to other test classes. These common methods can be called by any test method in your Apex classes to set up test data before running the test. While you can create public methods for test data creation in a regular Apex class, without the IsTest annotation, you don’t get the benefit of excluding this code from the organization code size limit.

This is an example of a test utility class. It contains one method, createTestRecords, which accepts the number of accounts to create and the number of contacts per account. The next example shows a test method that calls this method to create some data.

@IsTest
public with sharing class TestDataFactory {
    public static void createTestRecords(Integer numAccts, Integer numContactsPerAcct) {
        List<Account> accts = new List<Account>();
        
        for(Integer i=0;i<numAccts;i++) {
            Account a = new Account(Name='TestAccount' + i);
            accts.add(a);
        }
        insert as user accts;
        
        List<Contact> cons = new List<Contact>();
        for (Integer j=0;j<numAccts;j++) {
            Account acct = accts\[j\];            
            // For each account just inserted, add contacts
            for (Integer k=numContactsPerAcct\*j;k<numContactsPerAcct\*(j+1);k++) {
                cons.add(new Contact(firstname='Test'+k,
                                     lastname='Test'+k,
                                     AccountId=acct.Id));
            }
        }
        // Insert all contacts for all accounts
        insert as user cons;
    }
}

The test method in this class calls the test utility method, createTestRecords, to create five test accounts with three contacts each.

@IsTest
private with sharing class MyTestClass {
    @IsTest
    static void test1() {
        TestDataFactory.createTestRecords(5,3);
        // Run some tests
    }
}