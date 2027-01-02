---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e00c5d2ef8eb54904903cbf590063109c14c1be840b091d76acbb1bfaa595aa2
title: describeDataCategoryGroups()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-soap/guides/api/calls/sforce-api-calls-describedatacategorygroups.md
canonical_url: https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-describedatacategorygroups.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b5dac014ebb79ecc10cfe87b6dda92cd7627b6a72d22e283aad8a25912ffe32f
products:
  - Salesforce Platform
---

# `describeDataCategoryGroups()`

Retrieves available category groups for objects specified in the request.

## Syntax

```java
DescribeDataCategoryGroupResult[] = connection.describeDataCategoryGroups()(string[] sObjectTypes);
```

## Usage

Use this call to describe the available category groups for the objects specified in the request. This call can be used with the `describeDataCategoryGroupStructures()` call to describe all the categories available for a specific object. For additional information about data categories, see “Work with Data Categories” in the Salesforce online help.

## Sample Code—Java

This sample shows how to retrieve the data category groups associated with:

- Salesforce Knowledge articles
- Questions from the Answers feature

It returns the name, label and description of a category group and the name of the associated `sobject` (article or question). It also returns the number of data categories in the data category group.



```codesegment
public void describeDataCategoryGroupsSample() {
                try {
                // Make the describe call for data category groups
                DescribeDataCategoryGroupResult[] results =
                connection.describeDataCategoryGroups(new String[] {
                "KnowledgeArticleVersion", "Question"});

                // Get the properties of each data category group
                for (int i = 0; i < results.length; i++) {
                System.out.println("sObject: " +
                results[i].getSobject());
                System.out.println("Group name: " +
                results[i].getName());
                System.out.println("Group label: " +
                results[i].getLabel());
                System.out.println("Group description: " +
                (results[i].getDescription()==null? "" :
                results[i].getDescription()));
                System.out.println("Number of categories: " +
                results[i].getCategoryCount());
                }
                } catch (ConnectionException ce) {
                ce.printStackTrace();
                }
                }
```

## Sample Code—C

This sample shows how to retrieve the data category groups associated with:

- Salesforce Knowledge articles
- Questions from the Answers feature

It returns the name, label and description of a category group and the name of the associated `sobject` (article or question). It also returns the number of data categories in the data category group.



```codesegment
public void describeDataCategoryGroups() {
                try {
                // Make the describe call for data category groups
                DescribeDataCategoryGroupResult[] results =
                binding.describeDataCategoryGroups(new String[] {
                "KnowledgeArticleVersion", "Question"});

                // Get the properties of each data category group
                for (int i = 0; i < results.Length; i++) {
                Console.WriteLine("sObject: " +
                results[i].sobject);
                Console.WriteLine("Group name: " +
                results[i].name);
                Console.WriteLine("Group label: " +
                results[i].label);
                Console.WriteLine("Group description: " +
                (results[i].description==null? "" :
                results[i].description));
                Console.WriteLine("Number of categories: " +
                results[i].categoryCount);
                }
                } catch (SoapException e) {
                Console.WriteLine("An unexpected error has occurred: " +
                e.Message + "\n" + e.StackTrace);
                }
                }
```

## Arguments

| Name           | Type     | Description                                                                                                                                                                                                                                                                                                                                    |
| -------------- | -------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `sObjectTypes` | string[] | The specified value can be: <ul><li>`KnowledgeArticleVersion`—to retrieve category groups associated with article types.</li><li>`Question`—to retrieve category groups associated with questions.</li></ul> For additional information about articles and questions, see "Work with Articles and Translations" in the Salesforce online help. |

## Response

`DescribeDataCategoryGroupResult`

## Faults

`InvalidSObjectFault`

`UnexpectedErrorFault`
