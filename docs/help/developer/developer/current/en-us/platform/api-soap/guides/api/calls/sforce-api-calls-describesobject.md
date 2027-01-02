---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c0d7c5fcfe97c3c49cdb2920c77ea5be4433ee5fbe76011bbe16bcb4785aab55
title: describeSObject()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-soap/guides/api/calls/sforce-api-calls-describesobject.md
canonical_url: https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-describesobject.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4ca87d54523b21900a829a373693643f325358f13d40263cb1d96bc4f4507726
products:
  - Salesforce Platform
---

# `describeSObject()`

Describes metadata (field list and object properties) for the specified object.

**note:** `describeSObjects()` supersedes `describeSObject()`. Use `describeSObjects()` instead of `describeSObject()`.

## Syntax

```java
DescribeSObjectResult = connection.describeSObject(string sObjectType);
```

## Usage

Use [`describeSObject()`](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-describesobject.md) to obtain metadata for a given object. You can first call [`describeGlobal()`](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-describeglobal.md) to retrieve a list of all objects for your organization, then iterate through the list and use [`describeSObject()`](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-describesobject.md) to obtain metadata about individual objects.

Your client application must be logged in with sufficient access rights to retrieve metadata about your organization’s data. For more information, see [Factors that Affect Data Access](https://developer.salesforce.com/docs/platform/api/guide/calls.md).

## Sample Code—Java

This sample calls `describeSObject()` to perform describes on the Account sObject. It retrieves some properties of the sObject describe result, such as the sObject name, label, and fields. It then iterates through the fields and gets the field properties. For picklist fields, it gets the picklist values and for reference fields, it gets the referenced object names. The sample writes the retrieved sObject and field properties to the console.



```codesegment
public void describeSObjectSample() {
    try {
        // Make the describe call
        DescribeSObjectResult describeSObjectResult =
            connection.describeSObject("Account");

        // Get sObject metadata
        if (describeSObjectResult != null) {
          System.out.println("sObject name: " +
                  describeSObjectResult.getName());
        if (describeSObjectResult.isCreateable())
            System.out.println("Createable");

        // Get the fields
        Field[] fields = describeSObjectResult.getFields();
        System.out.println("Has " + fields.length + " fields");

        // Iterate through each field and gets its properties
        for (int i = 0; i < fields.length; i++) {
          Field field = fields[i];
          System.out.println("Field name: " + field.getName());
          System.out.println("Field label: " + field.getLabel());

          // If this is a picklist field, show the picklist values
          if (field.getType().equals(FieldType.picklist)) {
              PicklistEntry[] picklistValues =
                  field.getPicklistValues();
              if (picklistValues != null) {
                System.out.println("Picklist values: ");
                for (int j = 0; j < picklistValues.length; j++) {
                  if (picklistValues[j].getLabel() != null) {
                    System.out.println("\tItem: " +
                        picklistValues[j].getLabel()
                    );
                  }
                }
              }
          }

          // If a reference field, show what it references
          if (field.getType().equals(FieldType.reference)) {
              System.out.println("Field references the " +
                      "following objects:");
              String[] referenceTos = field.getReferenceTo();
              for (int j = 0; j < referenceTos.length; j++) {
                  System.out.println("\t" + referenceTos[j]);
              }
          }
	    }
	  }
	} catch (ConnectionException ce) {
	    ce.printStackTrace();
    }
}
```

## Sample Code—C

This sample calls `describeSObject()` to perform describes on the Account sObject. It retrieves some properties of the sObject describe result, such as the sObject name, label, and fields. It then iterates through the fields and gets the field properties. For picklist fields, it gets the picklist values and for reference fields, it gets the referenced object names. The sample writes the retrieved sObject and field properties to the console.



```codesegment
public void describeSObjectSample() {
    try {
        // Make the describe call
        DescribeSObjectResult describeSObjectResult =
            binding.describeSObject("Account");

        // Get sObject metadata
        if (describeSObjectResult != null) {
            Console.WriteLine("sObject name: " +
                    describeSObjectResult.name);
        if (describeSObjectResult.createable)
            Console.WriteLine("Createable");

        // Get the fields
        Field[] fields = describeSObjectResult.fields;
        Console.WriteLine("Has " + fields.Length + " fields");

        // Iterate through each field and gets its properties
        for (int i = 0; i < fields.Length; i++) {
            Field field = fields[i];
            Console.WriteLine("Field name: " + field.name);
            Console.WriteLine("Field label: " + field.label);

            // If this is a picklist field, show the picklist values
            if (field.type.Equals(fieldType.picklist)) {
                PicklistEntry[] picklistValues =
                    field.picklistValues;
                if (picklistValues != null) {
                    Console.WriteLine("Picklist values: ");
                    for (int j = 0; j < picklistValues.Length; j++) {
                        if (picklistValues[j].label != null) {
                        Console.WriteLine("\tItem: " +
                            picklistValues[j].label);
                        }
                    }
                }
            }

            // If a reference field, show what it references
            if (field.type.Equals(fieldType.reference)) {
                Console.WriteLine("Field references the " +
                      "following objects:");
                String[] referenceTos = field.referenceTo;
                for (int j = 0; j < referenceTos.Length; j++) {
                    Console.WriteLine("\t" + referenceTos[j]);
                }
            }
        }
        }
    } catch (SoapException e) {
        Console.WriteLine("An unexpected error has occurred: " +
            e.Message + "\n" + e.StackTrace);
    }
}
```

## Arguments

| Name          | Type   | Description                                                                                                                                                                                                                                             |
| ------------- | ------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `sObjectType` | string | Object. The specified value must be a valid object for your organization. For a complete list of objects, see [Standard Objects](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_list.htm). |

## Response

[DescribeSObjectResult](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-describesobjects-describesobjectresult.md)

## Faults

[`InvalidSObjectFault`](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-concepts-core-data-objects.md)

[`UnexpectedErrorFault`](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-concepts-core-data-objects.md)

**See Also**

- [describeSObjects()](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-describesobjects.md)
- [describeGlobal()](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-describeglobal.md)
- [API Call Basics](https://developer.salesforce.com/docs/platform/api/guide/calls.md)
- [Using the Partner WSDL](https://developer.salesforce.com/docs/platform/api/partner/sforce-api-partner.md)
- [https://developer.salesforce.com/page/Sample_SOAP_Messages](https://developer.salesforce.com/page/Sample_SOAP_Messages)
