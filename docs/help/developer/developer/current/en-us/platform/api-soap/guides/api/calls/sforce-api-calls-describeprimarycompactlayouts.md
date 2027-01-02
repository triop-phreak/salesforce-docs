---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3041de5aac8578de37d537906a837264efa097e904de9145d13a561992dad655
title: describePrimaryCompactLayouts()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-soap/guides/api/calls/sforce-api-calls-describeprimarycompactlayouts.md
canonical_url: https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-describeprimarycompactlayouts.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 082c90a7d663452b099cc4e9009ce798187a8b3fbb75a82f8c5fc904f508373c
products:
  - Salesforce Platform
---

# `describePrimaryCompactLayouts()`

Retrieves metadata about the primary compact layout for each of the specified object types.

Information returned is limited to 100 objects.

## Syntax

```java
DescribeCompactLayout[] primaryCompactLayouts = connection.describePrimaryCompactLayouts(string[] sObjectType)
```

## Usage

Use this call to retrieve information about the primary compact layout for the given object types. This call returns metadata about a given primary compact layout. For more information about compact layouts, see Salesforce Help.

## Sample Code—Java



```java
public void testDescribePrimaryCompactLayoutsSample() {
  try {
    String[] objectsToDescribe = new String[] {"Account","Lead"};
      DescribeCompactLayout[] primaryCompactLayouts = connection.describePrimaryCompactLayouts(objectsToDescribe);

      for (int i = 0; i < primaryCompactLayouts.length; i++) {
        DescribeCompactLayout cLayout = primaryCompactLayouts[i];
        System.out.println(" There is a compact layout with name: " + cLayout.getName());

        // Write the objectType
        System.out.println(" This compact layout is the primary compact layout for: " + cLayout.getObjectType());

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
      }

    } catch (ConnectionException ce) {
      ce.printStackTrace();
  }
}
```

## Arguments

| Name           | Type     | Description                                                                                        |
| -------------- | -------- | -------------------------------------------------------------------------------------------------- |
| `sObjectTypes` | string[] | An array of one or more objects. The specified values must be valid objects for your organization. |

## Response

[DescribeCompactLayout](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-describecompactlayoutsresult.md#describecompactlayout)

## Faults

[`InvalidSObjectFault`](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-concepts-core-data-objects.md)

[`UnexpectedErrorFault`](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-concepts-core-data-objects.md)
