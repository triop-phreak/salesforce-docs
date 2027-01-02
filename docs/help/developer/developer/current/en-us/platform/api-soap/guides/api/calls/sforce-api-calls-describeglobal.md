---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 332ccf98ef9959ed6d8e5baeeb5cad593cc66bbb593bf7ff4f3e01b66b4a7804
title: describeGlobal()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-soap/guides/api/calls/sforce-api-calls-describeglobal.md
canonical_url: https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-describeglobal.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8642670d89d1fbbd7034d1997b92d030d8e7ad5606486f0f9e53e6c43d40bc7d
products:
  - Salesforce Platform
---

# `describeGlobal()`

Retrieves a list of available objects for your organization's data.

## Syntax

```java
DescribeGlobalResult = connection.describeGlobal();
```

## Usage

Use [`describeGlobal()`](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-describeglobal.md) to obtain a list of available objects for your organization. You can then iterate through this list and use [`describeSObjects()`](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-describesobjects.md) to obtain metadata about individual objects.

Your client application must be logged in with sufficient access rights to retrieve metadata about your organization’s data. .

## Sample Code—Java

This sample shows how to perform a global describe. It then retrieves the sObjects from the global describe result and writes their names to the console.



```codesegment
public void describeGlobalSample() {
    try {
        // Make the describeGlobal() call
        DescribeGlobalResult describeGlobalResult =
            connection.describeGlobal();

        // Get the sObjects from the describe global result
        DescribeGlobalSObjectResult[] sobjectResults =
            describeGlobalResult.getSobjects();

        // Write the name of each sObject to the console
        for (int i = 0; i < sobjectResults.length; i++) {
          System.out.println(sobjectResults[i].getName());
        }
    } catch (ConnectionException ce) {
        ce.printStackTrace();
    }
}
```

## Sample Code—C

This sample shows how to perform a global describe. It then retrieves the sObjects from the global describe result and writes their names to the console.



```codesegment
public void describeGlobalSample()
{
    try
    {
        // Make the describeGlobal() call
        DescribeGlobalResult dgr = binding.describeGlobal();

        // Get the sObjects from the describe global result
        DescribeGlobalSObjectResult[] sObjResults = dgr.sobjects;

        // Write the name of each sObject to the console
        for (int i = 0; i < sObjResults.Length; i++)
        {
            Console.WriteLine(sObjResults[i].name);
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

None.

## Response

DescribeGlobalResult

## Fault

[`UnexpectedErrorFault`](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-concepts-core-data-objects.md)

**See Also**

- [describeSObjects()](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-describesobjects.md)
- [API Call Basics](https://developer.salesforce.com/docs/platform/api/guide/calls.md)
- [Using the Partner WSDL](https://developer.salesforce.com/docs/platform/api/partner/sforce-api-partner.md)
- [https://developer.salesforce.com/page/Sample_SOAP_Messages](https://developer.salesforce.com/page/Sample_SOAP_Messages)
