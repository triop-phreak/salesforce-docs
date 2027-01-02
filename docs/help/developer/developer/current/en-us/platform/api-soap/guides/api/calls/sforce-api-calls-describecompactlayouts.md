---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 35a41b1f36a86574f739c6bde538495d90a3ff422b0d90e8a96bba34a46e8436
title: describeCompactLayouts()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-soap/guides/api/calls/sforce-api-calls-describecompactlayouts.md
canonical_url: https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-describecompactlayouts.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 102bb0e3b7dabe2243bffa2ea728da492fc2c893245c39adfa6c8c39b8967bae
products:
  - Salesforce Platform
---

# `describeCompactLayouts()`

Use this call to retrieve information about the compact layout for a given object type.

Retrieves metadata about compact layouts for the specified object type.

## Syntax

```java
DescribeCompactLayoutsResult compactLayoutResult = connection.describeCompactLayouts(string sObjectType, ID[] recordTypeId);
```

## Usage

Use this call to retrieve information about the compact layout for a given object type. This call returns metadata about a given compact layout, including the record type mappings. For more information about compact layouts, see the Salesforce Help .

## Sample Code—Java

This sample shows how to get the compact layouts of an Account sObject. It calls `describeCompactLayouts()` with the name of the sObject type to describe. After getting the compact layouts, the sample prints the images, fields, and action buttons found for each compact layout. Next, it prints the system default compact layout for the object, then the mapping information of record types to compact layouts.



```java
public void testDescribeCompactLayoutsSample() {
    try {
        String objectToDescribe = "Account";
        DescribeCompactLayoutsResult compactLayoutResult = connection
                .describeCompactLayouts(objectToDescribe, null);
        System.out.println("There are " + compactLayoutResult.getCompactLayouts().length
                + " compact layouts for the " + objectToDescribe + " object.");

        // Get all the compact layouts for the sObject
        for (int i = 0; i < compactLayoutResult.getCompactLayouts().length; i++) {
            DescribeCompactLayout cLayout = compactLayoutResult.getCompactLayouts()[i];
            System.out.println(" There is a compact layout with name: " + cLayout.getName());
            DescribeLayoutItem[] fieldItems = cLayout.getFieldItems();
            System.out.println(" There are " + fieldItems.length + " fields in this compact layout.");

            // Write field items
            for (int j = 0; j < fieldItems.length; j++) {
                System.out.println(j + " This compact layout has a field with name: " + fieldItems[j].getLabel());
            }

            DescribeLayoutItem[] imageItems = cLayout.getImageItems();
            System.out.println(" There are " + imageItems.length + " image fields in this compact layout.");

            // Write the image items
            for (int j = 0; j < imageItems.length; j++) {
                System.out.println(j + " This compact layout has an image field with name: " + imageItems[j].getLabel());
            }

            DescribeLayoutButton[] actions = cLayout.getActions();
            System.out.println(" There are " + actions.length + " buttons in this compact layout.");

            // Write the action buttons
            for (int j = 0; j < actions.length; j++) {
                System.out.println(j + " This compact layout has a button with name: " + actions[j].getLabel());
            }

            System.out.println("This object's default compact layout is: "
                    + compactLayoutResult.getDefaultCompactLayoutId());

            RecordTypeCompactLayoutMapping[] mappings = compactLayoutResult.getRecordTypeCompactLayoutMappings();
            System.out.println("There are " + mappings.length + " record type to compact layout mapping for the "
                    + objectToDescribe + " object.");
            for (int j = 0; j < mappings.length; j++) {
                System.out.println(j + " Record type " + mappings[j].getRecordTypeId()
                        + " is mapped to compact layout " + mappings[j].getCompactLayoutId());
            }
        }

    } catch (ConnectionException ce) {
        ce.printStackTrace();
    }

}

```

## Arguments

| Name                                                | Type   | Description                                                                                                                                                          |
| --------------------------------------------------- | ------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [`sObjectType`](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-describelayout.md) | string | The specified value must be a valid object for your organization. If the object is a person account, specify Account, or if it is a person contact, specify Contact. |
| `recordTypeId`                                      | ID[]   | Optional parameter that restricts the compact layout data returned to the specified record types.                                                                    |

## Response

[DescribeCompactLayoutsResult](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-describecompactlayoutsresult.md)

## Faults

[`InvalidSObjectFault`](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-concepts-core-data-objects.md)

[`UnexpectedErrorFault`](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-concepts-core-data-objects.md)
