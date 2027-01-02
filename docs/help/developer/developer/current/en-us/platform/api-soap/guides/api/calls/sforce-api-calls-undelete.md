---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c44541299aefc61f69ac987e264e8b61abf6d6ee5270c87b42b53c81aaa2d4bc
title: undelete()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-soap/guides/api/calls/sforce-api-calls-undelete.md
canonical_url: https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-undelete.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: df283700b3b5241516ce402736386f21a037b81bf60a0cba5ccc5c1b5ee2385b
products:
  - Salesforce Platform
---

# undelete()

Undeletes records from the Recycle Bin.

## Syntax

```java
UndeleteResult[] = connection.undelete(ID[] ids );

```

## Usage

Use this call to restore any deleted record that is undeletable, including those records in the Recycle Bin. Records can be put in the Recycle Bin as the result of a [`merge()`](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-merge.md) or [`delete()`](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-delete.md) call. You can identify deleted records, including records deleted as the result of a merge, using the [`queryAll()`](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-queryall.md) call.

You must verify that a record can be undeleted before attempting to delete it. Some records cannot be undeleted, for example, [Account](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_account.htm) records can be undeleted, but not [AccountTeamMember](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_accountteammember.htm) records. To verify that a record can be undeleted, check that the value of the [`undeletable`](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-describesobjects-describesobjectresult.md) flag in the [DescribeSObjectResult](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-describesobjects-describesobjectresult.md) for that object is set to `true`.

Since a delete call cascade-deletes child records, an undelete call undeletes the cascade-deleted records. For example, deleting an account deletes all the contacts associated with that account.

You can undelete records that were deleted as the result of a merge, but the child objects are reparented, which can’t be undone.

**note:** Starting with API version 15.0, if you specify a value for a field that contains a string, and the value is too large for the field, the call fails, and an error is returned. In previous versions of the API the value was truncated and the call succeeded. If you wish to keep the old behavior with versions 15.0 and later, use the [AllowFieldTruncationHeader](https://developer.salesforce.com/docs/platform/api/header/sforce-api-header-allowfieldtruncation.md) SOAP header.

This call supports the [AllOrNoneHeader](https://developer.salesforce.com/docs/platform/api/header/sforce-api-header-allornoneheader.md), [AllowFieldTruncationHeader](https://developer.salesforce.com/docs/platform/api/header/sforce-api-header-allowfieldtruncation.md), and [CallOptions](https://developer.salesforce.com/docs/platform/api/header/sforce-api-header-calloptions.md) headers.

## Rollback on Error

The [AllOrNoneHeader](https://developer.salesforce.com/docs/platform/api/header/sforce-api-header-allornoneheader.md) header allows you to roll back all changes unless all records are processed successfully. This header is available in API version 20.0 and later. Lets a call roll back all changes unless all records are processed successfully.

## Sample Code—Java

This sample calls `queryAll()` to get the last five deleted accounts. It then passes the IDs of these accounts to `undelete()`, which restores these accounts. Finally, it checks the results of the call and writes the IDs of the restored accounts or any errors to the console.



```codesegment
public void undeleteRecords() {
   try {
      // Get the accounts that were last deleted
      // (up to 5 accounts)
      QueryResult qResult = connection
            .queryAll("SELECT Id, SystemModstamp FROM "
                  + "Account WHERE IsDeleted=true "
                  + "ORDER BY SystemModstamp DESC LIMIT 5");

      String[] Ids = new String[qResult.getSize()];
      // Get the IDs of the deleted records
      for (int i = 0; i < qResult.getSize(); i++) {
         Ids[i] = qResult.getRecords()[i].getId();
      }

      // Restore the records
      UndeleteResult[] undelResults = connection.undelete(Ids);

      // Check the results
      for (UndeleteResult result : undelResults) {
         if (result.isSuccess()) {
            System.out.println("Undeleted Account ID: " + result.getId());
         } else {
            if (result.getErrors().length > 0) {
               System.out.println("Error message: "
                     + result.getErrors()[0].getMessage());
            }
         }
      }
   } catch (ConnectionException ce) {
      ce.printStackTrace();
   }
}
```

## Sample Code—C

This sample calls `queryAll()` to get the last five deleted accounts. It then passes the IDs of these accounts to `undelete()`, which restores these accounts. Finally, it checks the results of the call and writes the IDs of the restored accounts or any errors to the console.



```codesegment
public void undeleteRecords()
{
   try
   {
      // Get the accounts that were last deleted
      //   (up to 5 accounts)
      QueryResult qResult = binding.queryAll(
            "SELECT Id, SystemModstamp FROM " +
            "Account WHERE IsDeleted=true " +
            "ORDER BY SystemModstamp DESC LIMIT 5");

      String[] Ids = new String[qResult.size];
      // Get the IDs of the deleted records
      for (int i = 0; i < qResult.size; i++)
      {
         Ids[i] = qResult.records[i].Id;
      }

      // Restore the records
      UndeleteResult[] undelResults = binding.undelete(Ids);

      // Check the results
      foreach (UndeleteResult result in undelResults)
      {
         if (result.success)
         {
            Console.WriteLine("Undeleted Account ID: " +
                  result.id);
         }
         else
         {
            if (result.errors.Length > 0)
            {
               Console.WriteLine("Error message: " +
                     result.errors[0].message);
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

| Name  | Type | Description                        |
| ----- | ---- | ---------------------------------- |
| `ids` | ID[] | IDs of the records to be restored. |

## Response

[UndeleteResult](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-undelete-undeleteresult.md)

## Faults

[`UnexpectedErrorFault`](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-concepts-core-data-objects.md)

**See Also**

- [delete()](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-delete.md)
