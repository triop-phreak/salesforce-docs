---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 88e06212c7169b65efd8f841c9b1bc2efd2df74bf05f16c458dfebfa1a402ad8
title: describeSearchLayouts()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-soap/guides/api/calls/sforce-api-calls-describesearchlayout.md
canonical_url: https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-describesearchlayout.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 44f510d118ebbd05dd8eded723a365ea92e46a439d74fd448eee6557757adff7
products:
  - Salesforce Platform
---

# `describeSearchLayouts()`

Retrieves the search result layout configuration for one or more objects.

## Syntax

```java
DescribeSearchLayoutResult[] = binding.describeSearchLayouts(string sObjectType[]);

```

## Usage

Use [`describeSearchLayouts()`](#describesearchlayouts) to retrieve search layout information for one or more objects. This call is handy when you want to create a custom search results page with the same layout settings as in Salesforce.

## Sample

This sample shows how to retrieve the search result layout information for a list of objects.

```java
public void describeSearchLayoutSample(String[] sObjectTypes) {
        try {
            // Get the search layout of Account and Group
            DescribeSearchLayoutResult[] searchLayoutResults = connection.describeSearchLayouts(sObjectTypes);
            // Iterate through the results and display the label of each column
            for (int i = 0; i < sObjectTypes.length; i += 1) {
                String sObjectType = sObjectTypes[i];
                DescribeSearchLayoutResult result = searchLayoutResults[i];
                System.out.println("Top label for search results for " + sObjectType + " is " + result.getLabel() + " and should display " + result.getLimitRows() + " rows");
                System.out.println("Column labels for search results for " + sObjectType + " are: ");
                for (DescribeColumn column : result.getSearchColumns()) {
                    System.out.println(column.getLabel());
                }
            }
        } catch (ConnectionException ce) {
            ce.printStackTrace();
        }
    }

```

## Arguments

| Name          | Type     | Description                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| ------------- | -------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `sObjectType` | string[] | The list of objects you want to obtain search result layout configuration for. For example, if the object is a person account, specify Account, or if it is a person contact, specify Contact. The specified values must be valid objects in your organization. For a complete list of standard objects, see [Standard Objects](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_list.htm). |

## Response

[DescribeSearchLayoutResult](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-describesearchlayoutresult.md)

## Faults

[`InvalidSObjectFault`](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-concepts-core-data-objects.md)

[`UnexpectedErrorFault`](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-concepts-core-data-objects.md)
