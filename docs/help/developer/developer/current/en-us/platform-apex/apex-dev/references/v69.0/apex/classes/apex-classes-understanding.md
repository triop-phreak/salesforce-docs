---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9913a670d5e5a641e1028151cd7510f2ef2f4881fbe0d40cfa5a774ceed22aec
title: Classes
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-dev/references/v69.0/apex/classes/apex-classes-understanding.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-classes-understanding.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a19063d1bc88bb079f501c26296796c909a7e29f232fccae4b2465377076dc58
products:
  - Salesforce Platform
---

# Classes

As in Java, you can create classes in Apex. A _class_ is a template or blueprint from which objects are created. An _object_ is an instance of a class.

For example, the `PurchaseOrder` class describes an entire purchase order, and everything that you can do with a purchase order. An instance of the `PurchaseOrder` class is a specific purchase order that you send or receive.

All objects have _state_ and _behavior_, that is, things that an object knows about itself, and things that an object can do. The state of a PurchaseOrder object—what it knows—includes the user who sent it, the date and time it was created, and whether it was flagged as important. The behavior of a PurchaseOrder object—what it can do—includes checking inventory, shipping a product, or notifying a customer.

A class can contain variables and methods. Variables are used to specify the state of an object, such as the object's `Name` or `Type`. Since these variables are associated with a class and are members of it, they are commonly referred to as _member variables_. Methods are used to control behavior, such as `getOtherQuotes` or `copyLineItems`.

A class can contain other classes, exception types, and initialization code.

An _interface_ is like a class in which none of the methods have been implemented—the method signatures are there, but the body of each method is empty. To use an interface, another class must implement it by providing a body for all of the methods contained in the interface.

For more general information on classes, objects, and interfaces, see [http://java.sun.com/docs/books/tutorial/java/concepts/index.html](http://java.sun.com/docs/books/tutorial/java/concepts/index.html)

In addition to classes, Apex provides triggers, similar to database triggers. A trigger is Apex code that executes before or after database operations. See [Triggers](https://developer.salesforce.com/docs/platform/apex-dev/references/invokingapex/apex-triggers.md).

- [Apex Class Definition](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-classes-defining.md)

- [Class Variables](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-classes-declaring-variables.md)

- [Class Methods](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-classes-defining-methods.md)


    Learn how to define Apex methods. Understand the differences between passing method arguments by value and passing method arguments by reference.

- [Using Constructors](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-classes-constructors.md)

- [Access Modifiers](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-classes-access-modifiers.md)

- [Static and Instance Methods, Variables, and Initialization Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-classes-static.md)


    In Apex, you can have _static_ methods, variables, and initialization code. However, Apex classes can't be static. You can also have _instance_ methods, member variables, and initialization code, which have no modifiers, and _local_ variables.

- [Apex Properties](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-classes-properties.md)

- [Extending a Class](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-classes-extending.md)


    You can extend a class to provide more specialized behavior.

- [Extended Class Example](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-classes-example.md)
