---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1820aa8a91165f5afefe74c4f92f17902e4cbbf3ea126088a391bea994729008
title: queryMore()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-soap/guides/api/calls/sforce-api-calls-querymore.md
canonical_url: https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-querymore.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 665241f04b9f3a677601f43604105bf35b27d5f8e7e40de0ec395927eadfd79f
products:
  - Salesforce Platform
---

# `queryMore()`

Retrieves the next batch of query results.

## Syntax

```nolang
QueryResult queryResult = connection.queryMore(queryLocator)
```

`queryMore()` requires the `queryLocator` parameter, the value of which is the query locator id returned in the preceding `query()`.

## Usage

Use this call to get additional results from a `query()` or a preceding `queryMore()` call that returns a large number of records. The `query()` and `queryMore()` calls can retrieve up to 2,000 records in a batch. If there are more results that can be returned in a single batch, a server-side cursor and a [QueryLocator](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-query-querylocator.md) are created. The query locator is returned in QueryResult, and used in `queryMore()` to find the next batch of results.

The `queryMore()` call processes subsequent records in additional batches, resets the server-side cursor, and returns a newly generated query locator. To iterate through the records in the result set, call `queryMore()` repeatedly until all records in the result set have been processed and the `Done` flag is `true`.

You can't use `queryMore()` if a query includes a `GROUP BY` clause. See [Salesforce SOQL and SOSL Reference Guide: `GROUP BY`](https://developer.salesforce.com/docs/atlas.en-us.soql_sosl.meta/soql_sosl/sforce_api_calls_soql_select_groupby.htm) for more information.

When querying external objects, Salesforce Connect accesses the external data in real time via Web service callouts, and each `queryMore()` call results in a callout. The batch boundaries and page sizes depend on your adapter and how you set up the external data source.

We recommend:

- Avoid paging by filtering your queries of external objects to return fewer rows than the batch size, which by default is 2,000 rows. Remember, obtaining each batch requires a `queryMore()` call, which results in a Web service callout.
- If the external data frequently changes, avoid using `queryMore()` calls. If the external data is modified between `queryMore()` calls, you can get an unexpected `QueryResult`.

If the primary object for a `SELECT` statement is an external object, `queryMore()` supports only that primary object and doesn’t support subqueries.

See [Client-driven and Server-driven Paging for Salesforce Connect—OData 2.0 and 4.0 Adapters](https://help.salesforce.com/s/articleView?id=platform.odata_paging.htm&type=5).

## Sample Code—Java

This sample executes a query that fetches the first names and last names of all contacts. It calls `query()` with the query string to get the first batch of records. It then calls `queryMore()` in a loop to get subsequent batches of records until no records are returned. It writes the first and last names of the contacts queried to the console.



```codesegment
public void queryRecords() {
   QueryResult qResult = null;
   try {
      String soqlQuery = "SELECT FirstName, LastName FROM Contact";
      qResult = connection.query(soqlQuery);
      boolean done = false;
      if (qResult.getSize() > 0) {
         System.out.println("Logged-in user can see a total of "
            + qResult.getSize() + " contact records.");
         while (!done) {
            SObject[] records = qResult.getRecords();
            for (int i = 0; i < records.length; ++i) {
               Contact con = (Contact) records[i];
               String fName = con.getFirstName();
               String lName = con.getLastName();
               if (fName == null) {
                  System.out.println("Contact " + (i + 1) + ": " + lName);
               } else {
                  System.out.println("Contact " + (i + 1) + ": " + fName
                        + " " + lName);
               }
            }
            if (qResult.isDone()) {
               done = true;
            } else {
               qResult = connection.queryMore(qResult.getQueryLocator());
            }
         }
      } else {
         System.out.println("No records found.");
      }
      System.out.println("\nQuery succesfully executed.");
   } catch (ConnectionException ce) {
      ce.printStackTrace();
   }
}
```

## Sample Code—C

This sample executes a query that fetches the first names and last names of all contacts. It calls `query()` with the query string to get the first batch of records. It then calls `queryMore()` in a loop to get subsequent batches of records until no records are returned. It writes the first and last names of the contacts queried to the console.



```class
public void queryRecords()
{
   QueryResult qResult = null;
   try
   {
      String soqlQuery = "SELECT FirstName, LastName FROM Contact";
      qResult = binding.query(soqlQuery);
      Boolean done = false;
      if (qResult.size > 0)
      {
         Console.WriteLine("Logged-in user can see a total of "
            + qResult.size + " contact records.");
         while (!done)
         {
            sObject[] records = qResult.records;
            for (int i = 0; i < records.Length; ++i)
            {
               Contact con = (Contact)records[i];
               String fName = con.FirstName;
               String lName = con.LastName;
               if (fName == null)
               {
                  Console.WriteLine("Contact " + (i + 1) + ": " + lName);
               }
               else
               {
                  Console.WriteLine("Contact " + (i + 1) + ": " + fName
                        + " " + lName);
               }
            }
            if (qResult.done)
            {
               done = true;
            }
            else
            {
               qResult = binding.queryMore(qResult.queryLocator);
            }
         }
      }
      else
      {
         Console.WriteLine("No records found.");
      }
      Console.WriteLine("\nQuery succesfully executed.");
   }
   catch (SoapException e)
   {
      Console.WriteLine("An unexpected error has occurred: " +
                                 e.Message + "\n" + e.StackTrace);
   }
}
```

## Arguments

| Name           | Type                                                   | Description                                                                                                                                                                                                                                                                                                                                                                |
| -------------- | ------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `queryLocator` | [QueryLocator](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-query-querylocator.md) | Points to a server-side cursor in the database. Tracks the current processing location in the query results set and indicates the location of additional results. A query locator is a specialized string, similar to an ID, and is 18 characters long and begins with the prefix `0r8`. Required for retrieving subsequent sets of objects from query results, if needed. |

## Response

[QueryResult](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-query-queryresult.md)

## Faults

[`InvalidQueryLocatorFault`](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-concepts-core-data-objects.md)

[`UnexpectedErrorFault`](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-concepts-core-data-objects.md)

**See Also**

- [query()](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-query.md)
- [API Call Basics](https://developer.salesforce.com/docs/platform/api/guide/calls.md)
- [Change the Batch Size in Queries](https://developer.salesforce.com/docs/atlas.en-us.soql_sosl.meta/soql_sosl/sforce_api_calls_soql_changing_batch_size.htm)
