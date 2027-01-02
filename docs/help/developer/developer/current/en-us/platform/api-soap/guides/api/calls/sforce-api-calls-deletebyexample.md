---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: da9e30311138141a52b2f74c6419f2880fb01ad1e1b511e22a13144b77bad4bb
title: deleteByExample()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-soap/guides/api/calls/sforce-api-calls-deletebyexample.md
canonical_url: https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-deletebyexample.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f6813bfb7fd6936981f1dc52380f5402832fd68b1f26a855873aceef8b5ebdb4
products:
  - Salesforce Platform
---

# `deleteByExample()`

Use `deleteByExample()` to delete big object data from your org using an sObject as a template for what to delete. All data in a big object matching the values in the sObject templates are deleted.

## Syntax

```java
DeleteByExampleResult[] = connection.deleteByExample(sObject[] sObjects);
```

## Rules and Guidelines

When deleting data, consider the following rules and guidelines:

- Your client application must be logged in with sufficient access rights to delete individual objects within the specified object. For more information, see [Factors that Affect Data Access](https://developer.salesforce.com/docs/platform/api/guide/calls.md).
- You can't delete records for multiple object types in one call if one of those types is related to a feature in the Setup area in Salesforce. The only exceptions are the following objects:

  - Custom settings objects, which are similar to custom objects. For more information, see Create Custom Settings in Salesforce Help.
  - GroupMember
  - Group
  - User

## Basic Steps for Deleting Data

Deleting data involves these basic steps.

1.  Define an sObject using all the fields that make up the index of the big object.
2.  Specify the values for each field.
3.  Call `deleteByExample()`, passing in the sObject you created.
4.  Process the results in the `DeleteByExampleResult[]` to verify whether the records have been successfully deleted.

**note:** Repeating a successful `deleteByExample()` operation results in success, even if the data has already been deleted.

## Sample Code—Custom Big Objects

This sample shows how to delete records in a custom big object. In this example, `Account__c`, `Game_Platform__c`, and `Play_Date__c` are part of the custom big object’s index. All rows where `Account__c` is “001d000000Ky3xIAB”, `Game_Platform__c` is “iOS”, and `Play_Date__c` is “2017-11-28T19:13:36.000z” are deleted.

```java
public static void main(String[] args) {
    try{
        //Declare an sObject that has the values to delete
        sObject[] sObjectsToDelete = new sObject[1];
        sObject[] customerBO = new sObject();
        customerBO.setType("Customer_Interaction__b");
        customerBO.setField("Account__c","001d000000Ky3xIAB");
        customerBO.setField("Game_Platform__c","iOS");
        customerBO.setField("Play_Date__c","2017-11-28T19:13:36.000z");
        sObjectsToDelete[0] = customerBO;

        DeleteByExampleResult[] result = connection.deleteByExample(sObjectsToDelete);
    }
}
```

## Sample Code—Field Audit Trail

This sample shows how to delete records in [`FieldHistoryArchive`](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_fieldhistoryarchive.htm). All rows with the specified criteria are deleted.

```java
public static void main(String[] args) {
    try{
        //Declare an sObject that has the values to delete
        sObject[] sObjectsToDelete = new sObject[2];
        sObject[] fieldHistoryArchive_1 = new sObject();
        fieldHistoryArchive_1.setType("FieldHistoryArchive");
        fieldHistoryArchive_1.setField("FieldHistoryType","Account");
        fieldHistoryArchive_1.setField("ParentId","001d000000Ky3xIAB");
        fieldHistoryArchive_1.setField("CreatedDate","2017-11-28T19:13:36.000z");
        fieldHistoryArchive_1.setField("HistoryId","017D000000ESURXIA5");
        sObjectsToDelete[0] = fieldHistoryArchive_1;

        sObject[] fieldHistoryArchive_2 = new sObject();
        fieldHistoryArchive_2.setType("FieldHistoryArchive");
        fieldHistoryArchive_2.setField("FieldHistoryType","Account");
        fieldHistoryArchive_2.setField("ParentId","001d000000Ky3xIAB");
        fieldHistoryArchive_2.setField("CreatedDate","2017-11-29T19:13:36.000z");
        fieldHistoryArchive_2.setField("HistoryId","017D000000ESURMIA5");
        sObjectsToDelete[1] = fieldHistoryArchive_2;

        DeleteByExampleResult[] result = connection.deleteByExample(sObjectsToDelete);
    }
}
```

## Arguments

| Name      | Type      | Description                                                                                                               |
| --------- | --------- | ------------------------------------------------------------------------------------------------------------------------- |
| `sObject` | sObject[] | Array of one or more [sObjects](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-concepts-core-data-objects.md#sobject) to use as templates for deletion. |

## Response

[DeleteByExampleResult](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-deletebyexample-result.md)[]

## Faults

[`InvalidSObjectFault`](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-concepts-core-data-objects.md)

[`UnexpectedErrorFault`](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-concepts-core-data-objects.md)
