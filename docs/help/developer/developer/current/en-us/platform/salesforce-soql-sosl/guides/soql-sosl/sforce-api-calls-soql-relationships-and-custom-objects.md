---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fc88875b46ed8e298e2a65affcf6622dba471b51aa96ba663ec37cb45b6ff23b
title: Understanding Relationship Names, Custom Objects, and Custom Fields
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/salesforce-soql-sosl/guides/soql-sosl/sforce-api-calls-soql-relationships-and-custom-objects.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-soql-sosl/guide/sforce-api-calls-soql-relationships-and-custom-objects.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ab1d6a1d7f4c3259f2f9d0f9c62d4ddcbe0a7c34c67c3e5b454e51364b5606dd
products:
  - Salesforce Platform
---

# Understanding Relationship Names, Custom Objects, and Custom Fields

Custom objects can participate in relationship queries. Salesforce ensures that your custom object names, custom field names, and the relationship names that are associated with them remain unique, even if a standard object with the same name is available now or in the future. Having unique relationship queries is important in cases where the query traverses relationships that use the object, field, and relationship names.

This topic explains how relationship names for custom objects and custom fields are created and used.

When you create a new custom relationship in the Salesforce user interface, you are asked to specify the plural version of the object name, which you use for relationship queries:

![Step 3 of the New Custom Relationship wizard. The Field Label field is set to "Mother of Child" and the Child Relationship Name field is set to "Daughters."](https://developer.salesforce.com/media/salesforce-soql-sosl/custom_object1.gif)

Notice that the `Child Relationship Name` (parent to child) is the plural form of the child object name, in this case Daughters.

Once the relationship is created, notice that it has an `API Name`, which is the name of the custom field you created, appended by `__c` (underscore-underscore-c):

![The detail page for the Mother of Child custom field](https://developer.salesforce.com/media/salesforce-soql-sosl/custom_object2.gif)

When you refer to this field via the API, you must use this special form of the name. This prevents ambiguity in the case where Salesforce can create a standard object with the same name as your custom field. The same process applies to custom objects—when they are created, they have an `API Name`, the object named appended by `__c`, which must be used.

When you use a relationship name in a query, you must use the relationship names without the `__c`. Instead, append an `__r` (underscore underscore r).

For example:

- When you use a child-to-parent relationship, you can use dot notation:

  ```soql
  SELECT Id, FirstName__c, Mother_of_Child__r.FirstName__c
  FROM Daughter__c
  WHERE Mother_of_Child__r.LastName__c LIKE 'C%'
  ```

  This query returns the ID and first name of daughter objects, and the first name of the daughter's mother if the mother's last name begins with 'C.'

- Parent-to-child relationship queries do not use dot notation:

  ```soql
  SELECT LastName__c,
    (
      SELECT LastName__c
      FROM Daughters__r
    )
  FROM Mother__c
  ```

  The example above returns the last name of all mothers, and for each mother returned, the last name of the mother's daughters.
