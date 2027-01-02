---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1daf7b84bf1990fcdaa455bffd3e441407ab7ad5e5bf03c8881e26e9414cb65c
title: Add an Apex Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-dev/references/v69.0/apex/quickstart/apex-qs-class.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-qs-class.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 89da955e7320aced298ef64508c3a2408641785871d25d431f2c9c6a6c9ee3e0
products:
  - Salesforce Platform
---

# Add an Apex Class

In this step, you add an Apex class that contains a method for updating the book price. This method is called by the trigger that you’ll be adding in the next step.

Prerequisites:

- A Salesforce account in a sandbox Professional, Enterprise, Performance, or Unlimited Edition org, or an account in a Developer org.
- [The Book custom object](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-qs-customobject.md).

1.  From Setup, enter “Apex Classes” in the `Quick Find` box, then select **Apex Classes** and click **New**.

2.  In the class editor, enter this class definition:

    

    ```apex
    public with sharing class MyHelloWorld {

    }
    ```

    The previous code is the class definition to which you’ll be adding one method in the next step. Apex code is contained in _classes._ This class is defined as `public`, which means the class is available to other Apex classes and triggers. For more information, see [Classes, Objects, and Interfaces](https://developer.salesforce.com/docs/platform/apex-dev/references/classes/apex-classes.md).

3.  Add this method definition between the class opening and closing brackets.

    

    ```apex
    public static void applyDiscount(Book__c[] books) {
       for (Book__c b :books){
          b.Price__c *= 0.9;
       }
    }

    ```

    This method is called `applyDiscount`, and it’s both public and static. Because it’s a static method, you don't need to create an instance of the class to access the method—you can use the name of the class followed by a dot (.) and the name of the method. For more information, see [Static and Instance Methods, Variables, and Initialization Code](https://developer.salesforce.com/docs/platform/apex-dev/references/classes/apex-classes-static.md).

    This method takes one parameter, a list of Book records, which is assigned to the variable `books`. Notice the `__c` in the object name `Book__c`. This indicates that it’s a _custom object_ that you created. Standard objects that are provided in the Salesforce application, such as Account, don't end with this postfix.

    The next section of code contains the rest of the method definition:

    

    ```apex
    for (Book__c b :books){
       b.Price__c *= 0.9;
    }

    ```

    Notice the `__c` after the field name `Price__c`. This indicates that it’s a _custom field_ that you created. Standard fields that are provided by default in Salesforce are accessed using the same type of dot notation but without the `__c`, for example, `Name` doesn't end with `__c` in `Book__c.Name`. The statement `b.Price__c *= 0.9;` takes the old value of `b.Price__c`, multiplies it by 0.9, which means its value is discounted by 10%, and then stores the new value into the `b.Price__c` field. The `*=` operator is a shortcut. Another way to write this statement is `b.Price__c = b.Price__c * 0.9;`. See [Expression Operators](https://developer.salesforce.com/docs/platform/apex-dev/references/langcon/langcon-apex-expressions-operators-understanding.md).

4.  Click **Save** to save the new class. You now have this full class definition.

    

    ```apex
    public with sharing class MyHelloWorld {
       public static void applyDiscount(Book__c[] books) {
          for (Book__c b :books){
             b.Price__c *= 0.9;
          }
       }
    }
    ```

You now have a class that contains some code that iterates over a list of books and updates the Price field for each book. This code is part of the `applyDiscount` static method called by the trigger that you’ll create in the next step.
