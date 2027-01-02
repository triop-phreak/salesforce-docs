---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c105367e1a9635536dc11280524d8b1bd7987c7ab4a5f564c82bf0c0458ffaf4
title: describeDataCategoryGroupStructures()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-soap/guides/api/calls/sforce-api-calls-describedatacategorygroupstructures.md
canonical_url: https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-describedatacategorygroupstructures.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8d9b9b847b55b3940694d4a6be0bd3121d3f721e2b5eab0384ebfc94a8efff3a
products:
  - Salesforce Platform
---

# `describeDataCategoryGroupStructures()`

Retrieves available category groups along with their data category structure for objects specified in the request.

## Syntax

```java
describeDataCategoryGroupStructures()[] = connection.
                describeDataCategoryGroupStructures()(DataCategoryGroupSObjectTypePair[] pairs, boolean topCategoriesOnly)


```

## Usage

Use this call to return the visible data category structure for the given object category group pairs. First use [`describeDataCategoryGroups()`](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-describedatacategorygroups.md#describedatacategorygroups) to find the available category groups for the objects specified. From the returned list, choose the object category group pairs to pass as the input in `describeDataCategoryGroupStructures()`. This call returns all the visible categories and data category structure as output. For additional information about data categories and data category visibility, see “Work with Data Categories” and “Data Category Visibility” in Salesforce Help .

## Sample Code—Java

This sample shows how to use sObject and data category group pairs to retrieve data categories for each pair. It calls `describeDataCategoryGroupStructures()` with two pairs, KnowledgeArticleVersion/Regions and Question/Regions, and iterates through the results of this call. It gets the top categories for each result, which is “All”, and then gets the first-level child categories. The sample requires that you set up a data category group called `Regions` with some child categories and associate it with a knowledge article and questions. Alternatively, you can replace the data category group name in the sample if you want to use an existing data category group in your org that has a different name.



```codesegment
public void describeDataCateogryGroupStructuresSample() {
                try {
                // Create the data category pairs
                DataCategoryGroupSobjectTypePair pair1 =
                new DataCategoryGroupSobjectTypePair();
                DataCategoryGroupSobjectTypePair pair2 =
                new DataCategoryGroupSobjectTypePair();
                pair1.setSobject("KnowledgeArticleVersion");
                pair1.setDataCategoryGroupName("Regions");
                pair2.setSobject("Question");
                pair2.setDataCategoryGroupName("Regions");

                DataCategoryGroupSobjectTypePair[] pairs =
                new DataCategoryGroupSobjectTypePair[] {
                pair1,
                pair2
                };

                // Get the list of top level categories using the describe call
                DescribeDataCategoryGroupStructureResult[] results =
                connection.describeDataCategoryGroupStructures(
                pairs,
                false
                );

                // Iterate through each result and get some properties
                // including top categories and child categories
                for (int i = 0; i < results.length; i++) {
                DescribeDataCategoryGroupStructureResult result =
                results[i];
                String sObject = result.getSobject();
                System.out.println("sObject: " + sObject);
                System.out.println("Group name: " + result.getName());
                System.out.println("Group label: " + result.getLabel());
                System.out.println("Group description: " +
                result.getDescription());

                // Get the top-level categories
                DataCategory[] topCategories = result.getTopCategories();

                // Iterate through the top level categories and retrieve
                // some information
                for (int j = 0; j < topCategories.length; j++) {
                DataCategory topCategory = topCategories[j];
                System.out.println("Category name: " +
                topCategory.getName());
                System.out.println("Category label: " +
                topCategory.getLabel());
                DataCategory [] childCategories =
                topCategory.getChildCategories();
                System.out.println("Child categories: ");
                for (int k = 0; k < childCategories.length; k++) {
                System.out.println("\t" + k + ". Category name: " +
                childCategories[k].getName());
                System.out.println("\t" + k + ". Category label: " +
                childCategories[k].getLabel());
                }
                }
                }
                } catch (ConnectionException ce) {
                ce.printStackTrace();
                }
                }
```

## Sample Code—C

This sample shows how to use sObject and data category group pairs to retrieve data categories for each pair. It calls `describeDataCategoryGroupStructures()` with two pairs, KnowledgeArticleVersion/Regions and Question/Regions, and iterates through the results of this call. It gets the top categories for each result, which is “All”, and then gets the first-level child categories. The sample requires that you set up a data category group called `Regions` with some child categories and associate it with a knowledge article and questions. Alternatively, you can replace the data category group name in the sample if you want to use an existing data category group in your org that has a different name.



```codesegment
public void describeDataCateogryGroupStructuresSample() {
                try {
                // Create the data category pairs
                DataCategoryGroupSobjectTypePair pair1 =
                new DataCategoryGroupSobjectTypePair();
                DataCategoryGroupSobjectTypePair pair2 =
                new DataCategoryGroupSobjectTypePair();
                pair1.sobject = "KnowledgeArticleVersion";
                //pair1.setDataCategoryGroupName("Regions");
                pair1.dataCategoryGroupName = "KBArticleCategories";
                pair2.sobject = "Question";
                //pair2.setDataCategoryGroupName("Regions");
                pair2.dataCategoryGroupName = "KBArticleCategories";

                DataCategoryGroupSobjectTypePair[] pairs =
                new DataCategoryGroupSobjectTypePair[] {
                pair1,
                pair2
                };

                // Get the list of top level categories using the describe call
                DescribeDataCategoryGroupStructureResult[] results =
                binding.describeDataCategoryGroupStructures(
                pairs,
                false
                );

                // Iterate through each result and get some properties
                // including top categories and child categories
                for (int i = 0; i < results.Length; i++) {
                DescribeDataCategoryGroupStructureResult result =
                results[i];
                String sObject = result.sobject;
                Console.WriteLine("sObject: " + sObject);
                Console.WriteLine("Group name: " + result.name);
                Console.WriteLine("Group label: " + result.label);
                Console.WriteLine("Group description: " +
                result.description);

                // Get the top-level categories
                DataCategory[] topCategories = result.topCategories;

                // Iterate through the top level categories and retrieve
                // some information
                for (int j = 0; j < topCategories.Length; j++) {
                DataCategory topCategory = topCategories[j];
                Console.WriteLine("Category name: " +
                topCategory.name);
                Console.WriteLine("Category label: " +
                topCategory.label);
                DataCategory [] childCategories =
                topCategory.childCategories;
                Console.WriteLine("Child categories: ");
                for (int k = 0; k < childCategories.Length; k++) {
                Console.WriteLine("\t" + k + ". Category name: " +
                childCategories[k].name);
                Console.WriteLine("\t" + k + ". Category label: " +
                childCategories[k].label);
                }
                }
                }
                }
                catch (SoapException e)
                {
                Console.WriteLine("An unexpected error has occurred: " +
                e.Message + "\n" + e.StackTrace);
                }
                }
```

## Arguments

| Name                | Type                                                                       | Description                                                                                                                                                                                                                                                                |
| ------------------- | -------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `pairs`             | [DataCategoryGroupSObjectTypePair](#describedatacategorygroupstructures)[] | Specifies a category group and an object to query. Visible data categories are retrieved for that object.                                                                                                                                                                  |
| `topCategoriesOnly` | boolean                                                                    | Indicates whether the call returns only the top (`true`) or all the categories (`false`) visible depending on the user's data category group visibility settings. For more information on data category group visibility, see Data Category Visibility in Salesforce Help. |

DataCategoryGroupSObjectTypePair contains the following fields:

| Name                    | Type   | Description                                                     |
| ----------------------- | ------ | --------------------------------------------------------------- |
| `dataCategoryGroupName` | string | The unique name used for API access to the data category group. |
| `sobject`               | string | The object associated with the data category group              |

## Response

`describeDataCategoryGroupStructures()`

## Faults

[`InvalidSObjectFault`](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-concepts-core-data-objects.md)

[`UnexpectedErrorFault`](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-concepts-core-data-objects.md)
