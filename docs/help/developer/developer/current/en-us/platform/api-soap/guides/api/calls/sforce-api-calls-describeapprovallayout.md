---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4c2760dd4d845ee4d5936f3509e532f35e82a18d9d8695081c983eba5b184730
title: describeApprovalLayout()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-soap/guides/api/calls/sforce-api-calls-describeapprovallayout.md
canonical_url: https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-describeapprovallayout.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 57956a9909a5811d6ae503d4118c5cc0cb4738747441cf3fb518946c2dbe6e50
products:
  - Salesforce Platform
---

# describeApprovalLayout()

Retrieves metadata about approval layouts for the specified object type.

## Syntax

```java
DescribeApprovalLayoutResult approvalLayoutResult = connection.describeApprovalLayout(string sObjectType, string[] approvalProcessNames);
```

## Usage

Use this call to retrieve information about the approval layout for a given object type. Each approval process has one approval layout.

If you supply a null value for `approvalProcessNames`, all the approval layouts for the object are returned, instead of the approval layout of each specified approval process.

## Sample Code—Java

This sample shows how to get the approval layouts of an Account sObject. It calls `describeApprovalLayout()` with the name of the sObject type to describe. After getting the approval layouts, the sample prints the name and fields found for each approval layout.



```java
public void describeApprovalLayoutSample() {
  try {
    String objectToDescribe = "Account";
    DescribeApprovalLayoutResult approvalLayoutResult =
      connection.describeApprovalLayout(objectToDescribe, null);
    System.out.print("There are " + approvalLayoutResult.getApprovalLayouts().length);
    System.out.println(" approval layouts for the " + objectToDescribe + " object.");

    // Get all the approval layouts for the sObject
    for (int i = 0; i < approvalLayoutResult.getApprovalLayouts().length; i++) {
      DescribeApprovalLayout aLayout = approvalLayoutResult.getApprovalLayouts()[i];
      System.out.println(" There is an approval layout with name: " + aLayout.getName());
      DescribeLayoutItem[] layoutItems = aLayout.getLayoutItems();
      System.out.print(" There are " + layoutItems.length);
      System.out.println(" fields in this approval layout.");
      for (int j = 0; j < layoutItems.length; j++) {
        System.out.print("This approval layout has a field with name: ");
        System.out.println(layoutItems[j].getLabel());
      }
    }
  } catch (ConnectionException ce) {
    ce.printStackTrace();
  }
}
```

## Arguments

| Name                   | Type     | Description                                                                                                                                                          |
| ---------------------- | -------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `sObjectType`          | string   | The specified value must be a valid object for your organization. If the object is a person account, specify Account, or if it is a person contact, specify Contact. |
| `approvalProcessNames` | string[] | Optional array of the approval process API names to return approval layout metadata for.                                                                             |

## Response

[DescribeApprovalLayoutResult](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-describeapprovallayoutresult.md)

## Faults

[`InvalidSObjectFault`](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-concepts-core-data-objects.md)

[`UnexpectedErrorFault`](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-concepts-core-data-objects.md)
