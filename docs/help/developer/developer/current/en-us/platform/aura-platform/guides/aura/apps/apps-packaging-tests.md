---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 380ecbe9f55ea1e19e6ab787c0d042e6fd53bba39f8a079b3b025413e75ef697
title: Testing Your Apex Code
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/aura-platform/guides/aura/apps/apps-packaging-tests.md
canonical_url: https://developer.salesforce.com/docs/platform/aura-platform/guide/apps-packaging-tests.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c69714a3bb772c3245ba103ef0ab5fb8a53a83528528e0b2e2dac96a34195d65
products:
  - Salesforce Platform
---

# Testing Your Apex Code

Before you can upload a managed package, you must write and execute tests for your Apex code to meet minimum code coverage requirements. Also, all tests must run without errors when you upload your package to AppExchange.

To package your application and components that depend on Apex code, the following must be true.

-   Unit tests must cover at least 75% of your Apex code, and all of those tests must complete successfully.

    Note the following.

    -   When deploying Apex to a production organization, each unit test in your organization namespace is executed by default.
    -   Calls to `System.debug` aren’t counted as part of Apex code coverage.
    -   Test methods and test classes aren’t counted as part of Apex code coverage.
    -   While only 75% of your Apex code must be covered by tests, don’t focus on the percentage of code that is covered. Instead, make sure that every use case of your application is covered, including positive and negative cases, as well as bulk and single records. This approach ensures that 75% or more of your code is covered by unit tests.
-   Every trigger must have some test coverage.
-   All classes and triggers must compile successfully.

This sample shows an Apex test class for a custom object that’s wired up to a component.


```apex_code
@isTest
class TestExpenseController {
    static testMethod void test() {
        //Create new expense and insert it into the database        
        Expense__c exp = new Expense__c(name='My New Expense',
                             amount__c=20, client__c='ABC',
                             reimbursed__c=false, date__c=null);
         ExpenseController.saveExpense(exp);

        //Assert the name field and saved expense
        System.assertEquals('My New Expense',
                           ExpenseController.getExpenses()[0].Name,
                          'Name does not match');
        System.assertEquals(exp, ExpenseController.saveExpense(exp));
    }
}
```

**note:** Apex classes must be manually added to your package.

For more information on distributing Apex code, see [Debugging, Testing, and Deploying Apex ](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_debug_test_deploy.htm) in the *Apex Developer Guide*.

**See Also**  


-   [Distributing Applications and Components](https://developer.salesforce.com/docs/platform/aura-platform/guide/apps-packaging.md)

