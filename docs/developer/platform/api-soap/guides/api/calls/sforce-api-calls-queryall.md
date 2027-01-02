---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 862869bbc7ab087ecf0c70732af46afa93340b235791fa0846ec8497f3652889
title: queryAll()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-soap/guides/api/calls/sforce-api-calls-queryall.md
canonical_url: https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-queryall.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9896c63fd629f765560eca11bc1a3481dfe3ad7320cf09a1e814b787cf539a8f
products:
  - Salesforce Platform
---

# `queryAll()`

Retrieves data from specified objects, including records that have been deleted or archived.

**note:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Syntax

```java
QueryResult = connection.queryAll(string queryString);

```

## Usage

Use `queryAll()` to identify the records that have been deleted because of a merge or delete. `queryAll()` has read-only access to the field `isDeleted` but is otherwise the same as [`query()`](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-query.md). Use `queryAll()` in preparation to undelete records with the [`undelete()`](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-undelete.md) call.

To find records that have been deleted, specify `isDeleted = true` in the query string. For merged records, request the [`masterRecord`](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-merge.md). For example:



```codesegment
SELECT id, isDeleted, masterRecordId FROM Account WHERE masterRecordId='100000000000Abc'
```

Filter on the `isArchived` field to find only the archived objects. You can update or delete archived records, but you can't update the `isArchived` field.

**note:** Because Salesforce doesn’t track changes to external data, `queryAll()` behaves the same as `query()` for external objects.

## Arguments

| Name          | Type   | Description                                                                                                                                                                                                                                                                       |
| ------------- | ------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `queryString` | string | Contains the SOQL query, which specifies the object to query, the fields to return, and any conditions for including a specific object in the query. See [Salesforce SOQL and SOSL Reference Guide](https://developer.salesforce.com/docs/atlas.en-us.soql_sosl.meta/soql_sosl/). |

## Sample Code—Java

This sample performs a query to get all the accounts, whether they’re deleted or not. It sets a custom batch size of 250 records. It fetches all batches of records by calling `queryAll()` the first time and then `queryMore()`. The names and the value of the isDeleted fields of all returned accounts are written to the console.



```codesegment
public void queryAllRecords() {
   // Setting custom batch size
   connection.setQueryOptions(250);

   try {
      String soqlQuery = "SELECT Name, IsDeleted FROM Account";
      QueryResult qr = connection.queryAll(soqlQuery);
      boolean done = false;
      if (qr.getSize() > 0) {
         System.out.println("Logged-in user can see a total of "
               + qr.getSize()
               + " contact records (including deleted records).");
         while (!done) {
            SObject[] records = qr.getRecords();
            for (int i = 0; i < records.length; i++) {
               Account account = (Account) records[i];
               boolean isDel = account.getIsDeleted();
               System.out.println("Account " + (i + 1) + ": "
                     + account.getName() + " isDeleted = "
                     + account.getIsDeleted());
            }
            if (qr.isDone()) {
               done = true;
            } else {
               qr = connection.queryMore(qr.getQueryLocator());
            }
         }
      } else {
         System.out.println("No records found.");
      }
   } catch (ConnectionException ce) {
      ce.printStackTrace();
   }
}
```

## Sample Code—C

This sample performs a query to get all the accounts, whether they’re deleted or not. It sets a custom batch size of 250 records. It fetches all batches of records by calling `queryAll()` the first time and then `queryMore()`. The names and the value of the isDeleted fields of all returned accounts are written to the console.



```codesegment
public void queryAllRecords()
{
   // Setting custom batch size
   QueryOptions qo = new QueryOptions();
   qo.batchSize = 250;
   qo.batchSizeSpecified = true;
   binding.QueryOptionsValue = qo;

   try
   {
      String soqlQuery = "SELECT Name, IsDeleted FROM Account";
      QueryResult qr = binding.queryAll(soqlQuery);
      Boolean done = false;
      if (qr.size > 0)
      {
         Console.WriteLine("Logged-in user can see a total of "
               + qr.size
               + " contact records (including deleted records).");
         while (!done)
         {
            sObject[] records = qr.records;
            for (int i = 0; i < records.Length; i++)
            {
               Account account = (Account)records[i];
               Boolean isDel = (Boolean)account.IsDeleted;
               Console.WriteLine("Account " + (i + 1) + ": "
                     + account.Name + " isDeleted = "
                     + account.IsDeleted);
            }
            if (qr.done)
            {
               done = true;
            }
            else
            {
               qr = binding.queryMore(qr.queryLocator);
            }
         }
      }
      else
      {
         Console.WriteLine("No records found.");
      }
   }
   catch (SoapException e)
   {
      Console.WriteLine("An unexpected error has occurred: " +
                                 e.Message + "\n" + e.StackTrace);
   }
}
```

## Response

[QueryResult](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-query-queryresult.md)

## Faults

[`MalformedQueryFault`](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-concepts-core-data-objects.md)

[`InvalidSObjectFault`](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-concepts-core-data-objects.md)

[`InvalidFieldFault`](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-concepts-core-data-objects.md)

[`UnexpectedErrorFault`](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-concepts-core-data-objects.md)

**See Also**

- [API Call Basics](https://developer.salesforce.com/docs/platform/api/guide/calls.md)
- [queryMore()](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-querymore.md)
