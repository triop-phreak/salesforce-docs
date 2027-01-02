---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8a81b6b74bfbe6d4d9a3eaaa62e557af17809edbadec24fbe42e2fed9488d94c
title: emptyRecycleBin()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-soap/guides/api/utils/sforce-api-calls-emptyrecyclebin.md
canonical_url: https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-emptyrecyclebin.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 851f26c30fb2aaf275de4b410b14dba22d5d70d6174a04966b9819271503cc48
products:
  - Salesforce Platform
---

# `emptyRecycleBin()`

Delete records from the recycle bin immediately.

## Syntax

```nolang
EmptyRecycleBinResult[] = connection.emptyRecycleBin(ID[] ids);

```

## Usage

The Recycle Bin lets you view and restore recently deleted records for 15 days before they’re permanently deleted. Your org can have up to 5,000 records per license in the Recycle Bin at any one time. For example, if your org has five user licenses, 25,000 records can be stored in the Recycle Bin. If your org reaches its Recycle Bin limit, Salesforce automatically removes the oldest records, as long as they’ve been in the recycle bin for at least two hours.

If you know you’re adding a great number of records to the Recycle Bin, and you don’t want to [`undelete()`](https://developer.salesforce.com/docs/platform/api/calls/sforce-api-calls-undelete.md) them, you can remove them before the Salesforce process deletes records. For example, you can use this call if you’re loading a large number of records for testing, or if you’re doing a large number of [`create()`calls](https://developer.salesforce.com/docs/platform/api/calls/sforce-api-calls-create.md) followed by [`delete()` calls](https://developer.salesforce.com/docs/platform/api/calls/sforce-api-calls-delete.md).

## Rules and Guidelines

When emptying recycle bins, consider the following rules and guidelines:

- The logged in user can delete any record that they can query in their Recycle Bin, or the recycle bins of any subordinates. If the logged in user has Modify All Data permission, they can query and delete records from any Recycle Bin in the organization.
- Available in version 10.0 and later.
- The maximum number of records is 200.
- Don’t include the IDs of any records to be cascade deleted, or an error occurs.
- After records are deleted using this call, they can’t be `undelete()`.
- After records are deleted from the Recycle Bin using this call, they can be queried using [`queryAll()`](https://developer.salesforce.com/docs/platform/api/calls/sforce-api-calls-queryall.md) for some time. Typically this time is 24 hours, but can be shorter or longer.

## Sample Code—Java

This sample shows how to empty the Recycle Bin. It accepts an array containing the IDs of the records to remove from the Recycle Bin. It calls `emptyRecycleBin()` and passes it the array of IDs. Next, it iterates over the results and writes the IDs of the removed records or the first error of the failed records to the console.



```codesegment
public void emptyRecycleBin(String[] ids) {
   try {
      EmptyRecycleBinResult[] emptyRecycleBinResults = connection
            .emptyRecycleBin(ids);
      for (int i = 0; i < emptyRecycleBinResults.length; i++) {
         EmptyRecycleBinResult emptyRecycleBinResult = emptyRecycleBinResults[i];
         if (emptyRecycleBinResult.isSuccess()) {
            System.out.println("Recycled ID: "
                  + emptyRecycleBinResult.getId());
         } else {
            Error[] errors = emptyRecycleBinResult.getErrors();
            if (errors.length > 0) {
               System.out
                     .println("Error code: " + errors[0].getStatusCode());
               System.out
                     .println("Error message: " + errors[0].getMessage());
            }
         }
      }
   } catch (ConnectionException ce) {
      ce.printStackTrace();
   }
}
```

## Sample Code—C

This sample shows how to empty the Recycle Bin. It accepts an array containing the IDs of the records to remove from the Recycle Bin. It calls `emptyRecycleBin()` and passes it the array of IDs. Next, it iterates over the results and writes the IDs of the removed records or the first error of the failed records to the console.



```codesegment
public void emptyRecycleBin(String[] ids)
{
   try
   {
      EmptyRecycleBinResult[] emptyRecycleBinResults =
         binding.emptyRecycleBin(ids);
      for (int i = 0; i < emptyRecycleBinResults.Length; i++)
      {
         EmptyRecycleBinResult emptyRecycleBinResult = emptyRecycleBinResults[i];
         if (emptyRecycleBinResult.success)
         {
            Console.WriteLine("Recycled ID: "
                  + emptyRecycleBinResult.id);
         }
         else
         {
            Error[] errors = emptyRecycleBinResult.errors;
            if (errors.Length > 0)
            {
               Console.WriteLine("Error code: " + errors[0].statusCode);
               Console.WriteLine("Error message: " + errors[0].message);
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

| Name  | Type | Description                                                                                                                |
| ----- | ---- | -------------------------------------------------------------------------------------------------------------------------- |
| `ids` | ID[] | Array of one or more IDs associated with the records to delete from the Recycle Bin. The maximum number of records is 200. |

## Response

[EmptyRecycleBinResult](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-emptyrecyclebin-result.md)

## Faults

[`InvalidSObjectFault`](https://developer.salesforce.com/docs/platform/api/calls/sforce-api-calls-concepts-core-data-objects.md)

[`UnexpectedErrorFault`](https://developer.salesforce.com/docs/platform/api/calls/sforce-api-calls-concepts-core-data-objects.md)

**See Also**

- [delete()](https://developer.salesforce.com/docs/platform/api/calls/sforce-api-calls-delete.md)
- [undelete()](https://developer.salesforce.com/docs/platform/api/calls/sforce-api-calls-undelete.md)
