---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 338436ad575f98ea9818f8d0169a94061bc5e1369fbd4594496e6655e233b2ec
title: Add an Apex Trigger
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-dev/references/v69.0/apex/quickstart/apex-qs-trigger.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-qs-trigger.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 39c1b9575b780fcb68113c5ec7891005b5d1f354e1e853c822aaa800abc1c6d4
products:
  - Salesforce Platform
---

# Add an Apex Trigger

In this step, you create a trigger for the `Book__c` custom object that calls the `applyDiscount` method of the `MyHelloWorld` class that you created in the previous step.

Prerequisites:

- A Salesforce account in a sandbox Professional, Enterprise, Performance, or Unlimited Edition org, or an account in a Developer org.
- [The MyHelloWorld Apex class.](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-qs-class.md)

A _trigger_ is a piece of code that executes before or after records of a particular type are inserted, updated, or deleted from the Lightning Platform database. Every trigger runs with a set of context variables that provide access to the records that caused the trigger to fire. All triggers run in bulk; that is, they process several records at once.

1.  From the object management settings for books, go to Triggers, and then click **New**.

2.  In the trigger editor, delete the default template code and enter this trigger definition:

    

    ```apex
    trigger HelloWorldTrigger on Book__c (before insert) {

       Book__c[] books = Trigger.new;

       MyHelloWorld.applyDiscount(books);
    }

    ```

    The first line of code defines the trigger:

    

    ```apex
    trigger HelloWorldTrigger on Book__c (before insert) {
    ```

    It gives the trigger a name, specifies the object on which it operates, and defines the events that cause it to fire. For example, this trigger is called HelloWorldTrigger, it operates on the `Book__c` object, and runs before new books are inserted into the database.

    The next line in the trigger creates a list of book records named `books` and assigns it the contents of a trigger context variable called `Trigger.new`. Trigger context variables such as `Trigger.new` are implicitly defined in all triggers and provide access to the records that caused the trigger to fire. In this case, `Trigger.new` contains all the new books that are about to be inserted.

    

    ```apex
    Book__c[] books = Trigger.new;
    ```

    The next line in the code calls the method `applyDiscount` in the `MyHelloWorld` class. It passes in the array of new books.

    

    ```apex
    MyHelloWorld.applyDiscount(books);

    ```

You now have all the code that is needed to update the price of all books that get inserted. However, there’s still one piece of the puzzle missing. Unit tests are an important part of writing code and are required. In the next step, you'll see why this is so and will be able to add a test class.

**See Also**

- [_Salesforce Help_: Find Object Management Settings](https://help.salesforce.com/HTViewHelpDoc?id=extend_click_find_objectmgmt_parent.htm)
